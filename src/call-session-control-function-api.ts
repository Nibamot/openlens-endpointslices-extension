import { Renderer } from "@k8slens/extensions";
import { CallSessionControlFunction } from "./call-session-control-function";

export const cscfApi = new Renderer.K8sApi.KubeApi({
  objectConstructor: CallSessionControlFunction,
});
