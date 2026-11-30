import type { NextConfig } from 'next';
const config:NextConfig={async redirects(){return [{source:'/stories',destination:'/insights',permanent:true},{source:'/d-1',destination:'/',permanent:false},{source:'/design-2',destination:'/',permanent:false},{source:'/design-3',destination:'/',permanent:false}];}};
export default config;
