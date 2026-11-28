import { mkdir, writeFile } from "node:fs/promises";

const files = {
  "favicon.png": "https://candy.ai/assets/pwa/icons/apple/Icon-App-60x60@3x-010de2e7f02801c7ffc9aef0b5e99559465237d6a1c0a88067e95a6d6970aa4e.png",
  "og-candy.png": "https://candy.ai/assets/logos/social_sharing_1200X630-dc5e40669a70a12c1f6a549ddf5fc46f68c903832665b87565209ccaed673756.png",
  "hero-1.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=82,width=1920/homepage_slides/uploads/6cc11f8d-cb7a-4d98-b091-f091bfa6cb87",
  "hero-2.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=82,width=1920/homepage_slides/uploads/559594e2-376d-44c0-b0ec-97c37882733b",
  "hero-3.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=82,width=1920/homepage_slides/uploads/c763a981-dd8b-4d3e-be0c-fd6ad40b8954",
  "hero-4.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=82,width=1920/homepage_slides/uploads/6dac359d-b0ab-4a5e-9293-a98bf35ea2c2",
  "hero-5.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=82,width=1920/homepage_slides/uploads/3e071803-821f-4b7a-94c8-1a5ce64923c0",
  "hero-6.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=82,width=1920/homepage_slides/uploads/fef37671-2da3-45ed-9f52-51480dba8309",
  "wordmark-1.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=90,width=696/homepage_slides/uploads/9f830b80-49fb-4e6c-9e3b-454b7910c645",
  "wordmark-2.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=90,width=696/homepage_slides/uploads/779a50c5-ba0f-45be-9dbd-d89290e7acfc",
  "wordmark-3.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=90,width=696/homepage_slides/uploads/bdc22e65-a3bf-400c-a18c-128a0348960a",
  "wordmark-4.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=90,width=696/homepage_slides/uploads/aac634b1-3845-42bc-90ff-d71bb750190d",
  "wordmark-5.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=90,width=696/homepage_slides/uploads/7b255d69-f61a-45ed-8a33-1f63c1a91c84",
  "wordmark-6.webp": "https://cdn.candy.ai/cdn-cgi/image/format=webp,quality=90,width=696/homepage_slides/uploads/1a690457-bb50-4355-a18e-bf110c3978de",
  "lana-rhoades.webp": "https://cdn.candy.ai/755913357-d8d10221-a007-417d-a0e5-8e5245519c2d-360x600-webp90",
  "riley-reid.webp": "https://cdn.candy.ai/676319764-657b5f51-bd29-4203-a394-21f21ef09d59-360x600-webp90",
  "lena-paul.webp": "https://cdn.candy.ai/764892700-69ce4705-91a8-4db1-9d25-1cec0037a10e-360x600-webp90",
  "rhona.webp": "https://cdn.candy.ai/765869141-94469a71-00dc-446b-8302-025c2cb62684-360x600-webp90",
  "rosalind.webp": "https://cdn.candy.ai/765868183-e74604a1-42fd-4a3a-a060-df94c1be2c50-360x600-webp90",
  "hikari.webp": "https://cdn.candy.ai/764720020-77ea6de1-e7f1-4446-abf9-619ac1aa4f64-360x600-webp90",
  "kara.webp": "https://cdn.candy.ai/734020382-64fe6a43-c004-498d-8e0c-287f0caf280f-360x600-webp90",
  "diana.webp": "https://cdn.candy.ai/576878799-34090a4c-85a1-4508-ad47-6ca51f354c05-360x600-webp90",
  "sofia.webp": "https://cdn.candy.ai/329909794-51ca039d-7294-4bd8-b94b-cca92393786b-360x600-webp90",
  "yesi.webp": "https://cdn.candy.ai/749832144-2aa0494a-4db5-4e95-9e3c-8b454071a6fc-360x600-webp90",
};

await mkdir("public/media", { recursive: true });
for (const [name, url] of Object.entries(files)) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  await writeFile(`public/media/${name}`, Buffer.from(await response.arrayBuffer()));
  console.log(`downloaded ${name}`);
}

