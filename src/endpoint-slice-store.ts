import { Renderer } from "@k8slens/extensions";
import { EndpointSlice } from "./endpoint-slice";
import { endpointSliceApi } from "./endpoint-slice-api";

export class EndpointSliceStore extends Renderer.K8sApi.KubeObjectStore<EndpointSlice> {
  constructor() {
    super(endpointSliceApi);
  }
}

export const endpointSliceStore = new EndpointSliceStore();
