// functions/_middleware.js
export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  
  // آدرس Worker خودت (از قبل داری)
  const WORKER_URL = "https://uoylkmdn.ydohq1c013.workers.dev";
  
  // اگر مسیر /ws/ بود، به Worker بفرست
  if (url.pathname.startsWith('/ws/')) {
    const workerPath = url.pathname.replace('/ws', '');
    const workerFullUrl = `${WORKER_URL}${workerPath}`;
    const newRequest = new Request(workerFullUrl, request);
    return fetch(newRequest);
  }
  
  // بقیه مسیرها: سایت عادی نشون داده بشه
  return context.next();
}
