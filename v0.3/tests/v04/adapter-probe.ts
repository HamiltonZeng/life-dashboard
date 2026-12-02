import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {DeepSeekGateway,gatewayConfig,type Gateway,type GatewayResult} from '../../packages/ai/src/v03/gateway.js';

// Both adapters receive the exact same synthetic completion over an injected fetch implementation.
export function probeGateway(kind:'native-wire'|'sdk-wire',fixture:Gateway):Gateway {
  const cfg={...gatewayConfig({}),enabled:true,configured:true,apiKey:'fixture-only',model:'deepseek-flash',baseUrl:'https://synthetic.invalid'};
  return {async generate(context,signal):Promise<GatewayResult>{
    const expected=await fixture.generate(context,signal);
    let used=0;let observed:any;let destination="";
    const fetcher:typeof fetch=async(url,init)=>{
      destination=String(url);observed=JSON.parse(String(init?.body));used++;
      return Response.json({id:'fixture-completion',created:1800000000,model:cfg.model,object:'chat.completion',
        choices:[{index:0,finish_reason:'stop',message:{role:'assistant',content:JSON.stringify(expected.value)}}],
        usage:{prompt_tokens:100,completion_tokens:20,total_tokens:120,prompt_cache_hit_tokens:40,prompt_cache_miss_tokens:60}});
    };
    const check=()=>{
      assert.match(destination,/^https:\/\/synthetic\.invalid\/chat\/completions$/);
      const b=observed;assert.equal(b.model,cfg.model);assert.equal(b.max_tokens,cfg.maxOutput);
      assert.deepEqual(b.thinking,{type:'enabled'});assert.equal(b.reasoning_effort,'high');
      assert.equal(b.response_format.type,'json_object');
      const messages=[...b.messages];
      if(kind==='sdk-wire')assert.deepEqual(messages.shift(),{role:'system',content:'Return JSON.'});
      assert.deepEqual(messages[0],{role:'system',content:context.instructions});assert.equal(messages[1].role,'user');
      assert.deepEqual(JSON.parse(messages[1].content),JSON.parse(JSON.stringify(context.input)));assert.equal(messages.length,2);
    };
    if(kind==='native-wire'){
      const result=await new DeepSeekGateway(cfg,fetcher).generate(context,signal);
      check();assert.equal(used,1);assert.equal(result.usage?.cacheHit,40);return result;
    }
    const {createDeepSeek}=await import(pathToFileURL(resolve('.runtime/sdk-probe/node_modules/@ai-sdk/deepseek/dist/index.js')).href);
    const model=createDeepSeek({apiKey:cfg.apiKey,baseURL:cfg.baseUrl,fetch:fetcher}).chat(cfg.model);
    const response=await model.doGenerate({prompt:[{role:'system',content:context.instructions},{role:'user',content:[{type:'text',text:JSON.stringify(context.input)}]}],
      responseFormat:{type:'json'},maxOutputTokens:cfg.maxOutput,abortSignal:signal,providerOptions:{deepseek:{thinking:{type:'enabled'},reasoningEffort:'high'}}});
    check();assert.equal(used,1);
    const content=response.content.find((part:any)=>part.type==='text');assert.ok(content);
    return {value:JSON.parse(content.text),model:cfg.model,usage:{input:response.usage.inputTokens.total,output:response.usage.outputTokens.total}};
  }};
}
