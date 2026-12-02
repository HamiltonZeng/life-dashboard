import {setTimeout as delay} from 'node:timers/promises';
import {buildApp} from '../../apps/api/src/app.js';
import {PlanningService} from '../../apps/api/src/ai/service.js';
import {gatewayConfig} from '../../packages/ai/src/v03/gateway.js';
import {createPool} from '../../packages/db/src/client.js';
import {guardSynthetic} from '../v02-phase3/guard.js';
import {WorkflowGateway} from '../v03-phase2/fixtures.js';
guardSynthetic();
const pool=createPool();
const service=new PlanningService(pool,{gateway:new WorkflowGateway(),config:{...gatewayConfig({}),enabled:true,configured:true,model:'synthetic-offline'}});
const app=await buildApp(pool,{planning:service,profile:'mvp',origin:process.env.APP_ORIGIN});
await app.listen({host:'127.0.0.1',port:3001});
while(true){await service.tick();await service.reports.scheduleTick();await service.reports.tick();await delay(200);}
