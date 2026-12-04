import {randomUUID} from 'node:crypto';
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {chromium} from 'playwright';

const origin='http://127.0.0.1:18386',dir='.runtime/test-artifacts/v05';
mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||undefined});
const context=await browser.newContext({viewport:{width:1440,height:960},reducedMotion:'reduce',acceptDownloads:true});
const page=await context.newPage(),errors:string[]=[],checks:string[]=[];
page.setDefaultTimeout(12000);
page.on('pageerror',e=>errors.push(e.message));
try{
  await page.goto(origin);await page.locator('#ld-login-secret-input').fill('synthetic-browser-only-acceptance-secret-1202');
  await page.locator('#ld-login-form button[type=submit]').click();await page.locator('#ld-home-standard').waitFor();
  const call=async(method:string,path:string,data?:unknown)=>{
    const r=await context.request.fetch(origin+'/api/v1/'+path,{method,data,headers:{Origin:origin,'Idempotency-Key':randomUUID()}});
    assert.ok(r.ok(),await r.text());return (await r.json()).data;
  };
  const snap=await call('GET','bootstrap'),template=snap.record_types.find((t:any)=>t.name==='学习记录');
  const moduleId=template.module_id,taskTitle='日语听力 20 分钟';
  // A future-only template has a real receipt and contributes no current instance.
  const futureDay = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Shanghai'}).format(new Date(Date.now() + 86400000));
  const scheduled = await call('POST','task-templates',{id:randomUUID(),module_id:moduleId,title:'合成验收·明日起生效',
    category:'daily',timezone:'Asia/Shanghai',completion_mode:'manual',rule:null,
    schedule:{active_from:futureDay,active_until:null,weekdays:null,preferred_local_time:null}});
  assert.equal(scheduled.instance, null);
  const refresh = page.waitForResponse(r => r.url().endsWith('/task-instances/materialize') && r.request().method()==='POST');
  await page.reload();
  const {data: periodic} = await (await refresh).json();
  assert.ok(periodic.total_templates > periodic.instances.length);
  assert.equal(periodic.instances.length, periodic.reused.length);
  assert.ok(periodic.instances.every((task: {template_id: string}) => task.template_id !== scheduled.template.id));
  assert.ok(periodic.next_check_at);
  if (!periodic.instances.length) await page.locator('#ld-home-tasks').getByText('今日暂无待办或固定任务').waitFor();
  assert.equal(await page.locator('[data-periodic-status=error]').count(), 0);
  checks.push('明天生效的模板返回空集合和下次检查时间，首页正确显示今天暂无待办');
  const existing=snap.tasks.find((t:any)=>t.definition.title===taskTitle);
  const taskId=existing?.id??(await call('POST','task-templates',{id:randomUUID(),module_id:moduleId,title:taskTitle,
    category:'daily',timezone:'Asia/Shanghai',completion_mode:'record_required',color:'green',due_at:null,
    rule:{kind:'sum',record_type_id:template.id,threshold:'20',filters:[],field_key:'duration_minutes',unit:'分钟'}})).instance.id;
  const metric=snap.metrics.find((m:any)=>m.definition.name==='日语学习时长')??await call('POST','metrics',{id:randomUUID(),module_id:moduleId,record_type_id:template.id,
    name:'日语学习时长',unit:'分钟',aggregation:'sum',field_key:'duration_minutes',window:'all_time',timezone:'Asia/Shanghai',display_precision:0});
  const prefHome=await call('GET','home-preferences');
  await call('PATCH','home-preferences',{base_version:prefHome.version,pinned_metric_ids:[metric.id],pinned_trends:[{metric_id:metric.id,range:'last_7_days',grain:'1d'}]});
  await page.reload();await page.locator(`[data-home-task-card="${taskId}"]`).waitFor();
  const widths=()=>page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
  assert.deepEqual(await widths(),[1440,1440]);
  const main=page.locator('#ld-home-standard');
  const positions=await main.locator('[data-planning-root],#ld-home-tasks,#ld-home-recent').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().top));
  assert.ok(positions[0]<positions[1]&&positions[1]<positions[2]);
  checks.push('1440px 首页顺序与页面宽度');
  await page.locator('[name=planning_text]').fill('尚未提交的草稿');
  await page.locator('#ld-home-minimal-toggle-btn').click();await page.locator('#ld-minimal-exit-btn').waitFor();
  assert.equal(await page.locator('[name=planning_text]').inputValue(),'尚未提交的草稿');
  await page.locator('#ld-minimal-exit-btn').click();await page.locator('#ld-home-standard').waitFor();
  assert.equal(await page.locator('[name=planning_text]').inputValue(),'尚未提交的草稿');
  await page.locator('[name=planning_text]').fill('');checks.push('极简模式单击进出与草稿复用');
  await page.setViewportSize({width:360,height:780});
  assert.deepEqual(await page.locator('.ld-mobile-dock button').allTextContents().then(x=>x.map(y=>y.trim())),['今天','任务','记录','回顾','更多']);
  assert.deepEqual(await widths(),[360,360]);
  const manual=main.getByRole('button',{name:'手动记一条'});
  await manual.focus();await page.keyboard.press('Enter');const form=page.locator('#ld-form-record');await form.waitFor();
  await page.keyboard.press('Escape');await form.waitFor({state:'hidden'});
  assert.ok(await manual.evaluate(el=>el===document.activeElement));checks.push('键盘打开、Esc 返回原按钮');
  await page.locator(`[data-action=home-task-go-record][data-task-id="${taskId}"]`).click();
  assert.ok(await form.locator(`[name=task_id][value="${taskId}"]`).isChecked());
  assert.equal(await form.locator('[data-field-key=duration_minutes]').inputValue(),'');
  await form.locator('[data-field-key=topic]').fill('合成验收·日语听力');
  await form.locator('[data-field-key=duration_minutes]').fill('20');
  await page.setViewportSize({width:360,height:490});await form.locator('[data-field-key=duration_minutes]').focus();
  assert.ok(await page.locator('#ld-record-submit-btn').isVisible());
  await page.locator('#ld-record-submit-btn').click();
  const receipt=page.locator('.ld-save-receipt [data-action=open-record-detail]');await receipt.waitFor();
  const recordId=await receipt.getAttribute('data-record-id');assert.ok(recordId);
  await page.setViewportSize({width:360,height:780});await receipt.click();
  const detail=page.locator('#ld-modal-record-detail');await detail.locator('[data-history-version="1"]').waitFor();
  assert.match(await detail.innerText(),/20 分钟/);assert.ok(await detail.getByRole('button',{name:taskTitle}).isVisible());
  await detail.locator('[data-action=open-edit-record]').click();await form.locator('[data-field-key=duration_minutes]').fill('0');
  await page.locator('#ld-record-submit-btn').click();assert.match(await form.locator('[data-edit-diff]').innerText(),/20 → 0/);
  await form.getByRole('button',{name:'确认保存修改'}).click();
  await page.getByText('服务器已保存记录 · 第2版',{exact:false}).waitFor();
  await receipt.click();await detail.locator('[data-history-version="2"]').waitFor();
  await detail.locator('[data-history-version="1"] summary').click();
  assert.match(await detail.locator('[data-history-version="1"]').innerText(),/20 分钟/);
  await detail.locator('[data-history-version="2"] summary').click();
  assert.match(await detail.locator('[data-history-version="2"]').innerText(),/0 分钟/);
  await detail.locator('[data-action=close-modal]').last().click();
  await page.locator('.ld-mobile-dock [data-route="/"]').click();
  assert.match(await page.locator('#ld-home-recent').innerText(),/0分钟/);
  const todayTask=page.locator(`[data-home-task-card="${taskId}"]`);assert.match(await todayTask.innerText(),/0 \/ 20/);
  const periodicUrl = '**/api/v1/task-instances/materialize';
  await page.route(periodicUrl, route => route.fulfill({status:503, contentType:'application/json',
    body:JSON.stringify({error:{code:'UNAVAILABLE',message:'合成验收刷新失败'}})}));
  const warning = page.locator('#ld-home-tasks [data-periodic-status=error]');
  // A focus event can share the previous navigation's in-flight check. Exercise focus again after it settles.
  await page.waitForFunction(() => {
    if (document.querySelector('#ld-home-tasks [data-periodic-status=error]')) return true;
    window.dispatchEvent(new Event('focus'));
    return false;
  }, undefined, {polling: 250});
  assert.ok(await todayTask.isVisible());
  assert.equal(await receipt.getAttribute('data-record-id'), recordId);
  await page.unroute(periodicUrl);
  await warning.getByRole('button',{name:'重试任务刷新'}).click();
  await warning.waitFor({state:'detached'});
  checks.push('周期刷新失败仅在任务区提示，已保存的记录回执仍可打开，重试后提示消失');
  const plot=page.locator('#ld-home-trends');await plot.locator('.ld-trend-point:not(.is-null)').first().waitFor();
  assert.ok(await plot.locator('.ld-trend-point.is-null').count()>0);
  const emptyPoint=plot.locator('.ld-trend-point.is-null').first();
  await emptyPoint.focus();await emptyPoint.press('Enter');
  assert.match(await plot.locator('[data-trend-point-detail]').innerText(),/暂无数据/);
  assert.equal(await emptyPoint.evaluate(node=>document.activeElement===node),true,
    'Selecting a chart date with Enter should keep focus on the selected date');
  await plot.locator('.ld-trend-point:not(.is-null)').first().click();
  assert.match(await plot.locator('[data-trend-point-detail]').innerText(),/0 分钟/);
  await plot.getByRole('button',{name:'查看来源记录',exact:true}).click();
  await page.locator(`[data-record-card="${recordId}"]`).waitFor();
  assert.match(await page.locator('.ld-return-banner').last().innerText(),/1 条来源记录/);
  checks.push('从首页用键盘选择缺数据的日期，再由零值趋势点打开对应来源记录');
  checks.push('从今日任务带入正确模板与空数值，编辑后回算任务进度和趋势零值');
  checks.push('360px 手动记录20分钟、原记录回执、确认修改为0、两版历史');
  await page.locator('.ld-mobile-dock [data-route="/settings"]').click();
  await page.locator('[data-subtab=ai]').click();
  const pref=page.locator('[data-planning-preferences]');await pref.waitFor();
  await pref.locator('input[type=checkbox]').first().check();await pref.locator('button[type=submit]').click();
  await page.getByText('可以使用',{exact:true}).waitFor();
  await page.locator('.ld-mobile-dock [data-route="/review"]').click();await page.locator('.ld-main [data-route="/reports"]').click();
  const gen=page.locator('[data-report-section=generate]');await gen.locator('summary').click();await gen.locator('button').click();
  await page.locator(`[data-report-section=facts] [data-record-id="${recordId}"]`).first().waitFor({timeout:30000});
  await page.locator(`[data-report-section=facts] [data-record-id="${recordId}"]`).first().click();
  await detail.locator('[data-history-version="2"][open]').waitFor();
  await detail.locator('[data-action=close-modal]').last().click();
  await page.locator('[data-report-section=schedules]>summary').press('Enter');
  await page.locator('[data-report-section=schedule-daily]>summary').press('Enter');
  await page.locator('[data-report-schedule=daily] input[type=time]').waitFor();checks.push('报告正文、来源版本和键盘展开日程');
  await page.locator('.ld-mobile-dock [data-route="/settings"]').click();
  await page.locator('[data-subtab=account]').click();
  const link=page.locator('[data-action=export-data]');await link.focus();
  const downloadEvent=page.waitForEvent('download');await page.keyboard.press('Enter');
  const download=await downloadEvent;await download.saveAs(dir+'/browser-backup.json');
  const backup=JSON.parse(readFileSync(dir+'/browser-backup.json','utf8'));assert.ok(JSON.stringify(backup).includes(recordId));
  checks.push('键盘下载真实 JSON 文件');
  await page.goto(origin+'/reports');await page.locator('[data-report-root]').waitFor();await page.goBack();
  await page.goto(origin);await page.locator('#ld-home-standard').waitFor();
  for(const width of [360,1440]){
    await page.setViewportSize({width,height:width===360?780:960});
    for(let i=0;i<2;i++){
      const palette=await page.evaluate(()=>{
        const style=getComputedStyle(document.querySelector('.ld-panel-title')!);
        const button=getComputedStyle(document.querySelector('.ld-btn-primary')!);
        return {theme:document.documentElement.dataset.theme??document.body.dataset.theme,primary:style.color,
          base:style.getPropertyValue('--ld-bg-base').trim(),muted:style.getPropertyValue('--ld-text-muted').trim(),
          button:button.backgroundColor,buttonText:button.color};
      });
      const luminance=(value:string)=>{
        const rgb=value.startsWith('#')?value.slice(1).match(/../g)!.map(x=>parseInt(x,16)):value.match(/\d+/g)!.slice(0,3).map(Number);
        return rgb.map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i]!,0);
      };
      const ratio=(x:string,y:string)=>{const a=luminance(x),b=luminance(y);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);};
      assert.ok([ratio(palette.primary,palette.base),ratio(palette.muted,palette.base),ratio(palette.buttonText,palette.button)].every(x=>x>=4.5),JSON.stringify(palette));
      assert.deepEqual(await widths(),[width,width]);
      await page.screenshot({path:`${dir}/home-${width}-${palette.theme}.png`});
      await page.locator('[data-action=toggle-theme]:visible').first().click();
    }
  }
  assert.deepEqual(errors,[]);checks.push('360/1440 双主题正文和按钮对比度 ≥4.5，减少动效，无浏览器异常');
  writeFileSync(dir+'/browser.json',JSON.stringify({checks,recordId,page_errors:errors},null,2));
  console.log(checks.join('\n'));
}catch(e){
  console.error('Last completed checks',checks);
  await page.screenshot({path:dir+'/failure.png'});throw e;
}finally{await browser.close();}
