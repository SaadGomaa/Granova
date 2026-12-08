import {
  BootstrapContext,
  bootstrapApplication,
} from "@angular/platform-browser";
import { mergeApplicationConfig } from "@angular/core";
import { provideServerRendering, withRoutes } from "@angular/ssr";
import { App } from "./app/app/app";
import { appConfig } from "./app/app.config";
import { serverRoutes } from "./app/app.routes.server";
const config = mergeApplicationConfig(appConfig, {
  providers: [provideServerRendering(withRoutes(serverRoutes))],
});
export default (context: BootstrapContext) =>
  bootstrapApplication(App, config, context);
