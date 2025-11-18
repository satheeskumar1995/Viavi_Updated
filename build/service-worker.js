// service-worker.js
const CACHE_NAME = 'offline-cache-v1';
const urlsToCache = [
    '/',
    '/index.html',
    './fonts/Metropolis-ExtraLight.woff',
    './fonts/Metropolis-Light.woff',
    './fonts/Metropolis-Thin.woff',
    './static/viavi/1-VIAVI-Video Roll-V3.mp4',
    './static/viavi/10-KPI Validation.png',
    './static/viavi/11-Vision of RAN.mp4',
    './static/viavi/12-Testbed as a Service-Development.mp4',
    './static/viavi/13-Testbed as a Service - Deployment.png',
    './static/viavi/14-Testbed as a Service - Deployment.png',
    './static/viavi/15-VMware RIC Platform.png',
    './static/viavi/16-VMware RIC Platform.png',
    './static/viavi/17-VMware RIC Platform.png',
    './static/viavi/18-Digital Twin for Lab.png',
    './static/viavi/19-Digital Twin for Lab.png',
    './static/viavi/2-Testbed as a Service.png',
    './static/viavi/20-Digital Twin for Lab.png',
    './static/viavi/21-Digital Twin for Lab.png',
    './static/viavi/22-Digital Twin for Lab.png',
    './static/viavi/23-Digital Twin for Lab.png',
    './static/viavi/24-App Benchmarking.png',
    './static/viavi/25-Conflict Mitigation.png',
    './static/viavi/26-TBaaS-DTwin-Deployment.mp4',
    './static/viavi/27-Testbed as a Service - Operation.png',
    './static/viavi/28-Testbed as a Service - Operation.png',
    './static/viavi/29-Digital Twin for Lab - Operations.png',
    './static/viavi/3-Developer Sandbox.png',
    './static/viavi/30-Digital Twin for Lab - Operations.png',
    './static/viavi/31-Digital Twin for Lab - Operations.png',
    './static/viavi/32-Digital Twin for Lab - Operations.png',
    './static/viavi/33-Digital Twin for Lab - Operations.png',
    './static/viavi/34-Digital Twin for Lab - Operations.png',
    './static/viavi/4-Developer Sandbox.png',
    './static/viavi/5-Developer Sandbox.png',
    './static/viavi/6-Developer Sandbox.png',
    './static/viavi/7-Developer Sandbox.png',
    './static/viavi/8-VMware RIC SDK.png',
    './static/viavi/9-From Idea to Revenue.png'
  ];
  

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Opened cache');
      return cache.addAll(urlsToCache);
    })
  );
});

addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
