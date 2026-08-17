import { Renderer } from "@k8slens/extensions";
import { EndpointSlice } from "./endpoint-slice";

export const endpointSliceApi = new Renderer.K8sApi.KubeApi({
  objectConstructor: EndpointSlice,
});
