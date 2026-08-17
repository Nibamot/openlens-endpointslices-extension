import React from "react";
import { Renderer } from "@k8slens/extensions";
import { EndpointSlicesPage } from "./components/endpoint-slices-page";
import { endpointSliceApi } from "./endpoint-slice-api";
import { endpointSliceStore } from "./endpoint-slice-store";
import { CallSessionControlFunctionsPage } from "./components/call-session-control-functions-page";
import { cscfApi } from "./call-session-control-function-api";
import { cscfStore } from "./call-session-control-function-store";

const {
  Component: { Icon },
} = Renderer;

export default class EndpointSlicesExtension extends Renderer.LensExtension {
  clusterPages = [
    {
      id: "endpointslices",
      components: {
        Page: () => <EndpointSlicesPage />,
      },
    },
    {
      id: "callsessioncontrolfunctions",
      components: {
        Page: () => <CallSessionControlFunctionsPage />,
      },
    },
  ];

  clusterPageMenus = [
    {
      target: { pageId: "endpointslices" },
      title: "EndpointSlices",
      components: {
        Icon: () => <Icon material="device_hub" />,
      },
    },
    {
      target: { pageId: "callsessioncontrolfunctions" },
      title: "CallSessionControlFunctions",
      components: {
        Icon: () => <Icon material="call" />,
      },
    },
  ];

  async onActivate() {
    Renderer.K8sApi.apiManager.registerApi(endpointSliceApi as any);
    Renderer.K8sApi.apiManager.registerStore(endpointSliceStore as any);
    Renderer.K8sApi.apiManager.registerApi(cscfApi as any);
    Renderer.K8sApi.apiManager.registerStore(cscfStore as any);
  }
}
