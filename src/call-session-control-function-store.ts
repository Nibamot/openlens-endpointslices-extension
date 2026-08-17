import { Renderer } from "@k8slens/extensions";
import { CallSessionControlFunction } from "./call-session-control-function";
import { cscfApi } from "./call-session-control-function-api";

export class CallSessionControlFunctionStore extends Renderer.K8sApi.KubeObjectStore<CallSessionControlFunction> {
  constructor() {
    super(cscfApi);
  }
}

export const cscfStore = new CallSessionControlFunctionStore();
