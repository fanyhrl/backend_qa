import "dotenv/config";
import { createApp } from "./app";

const port = Number(process.env.PORT ?? 4000);

createApp().listen(port, () => {
  console.log(`qa-tools backend listening on http://localhost:${port}`);
});
