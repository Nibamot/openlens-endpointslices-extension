import { Renderer } from "@k8slens/extensions";

export interface EndpointSliceEndpoint {
  addresses: string[];
  conditions?: {
    ready?: boolean;
    serving?: boolean;
    terminating?: boolean;
  };
  targetRef?: {
    kind: string;
    name: string;
    namespace?: string;
  };
  nodeName?: string;
  zone?: string;
}

export interface EndpointSlicePort {
  name?: string;
  protocol?: string;
  port?: number;
  appProtocol?: string;
}

export class EndpointSlice extends Renderer.K8sApi.KubeObject {
  static kind = "EndpointSlice";
  static namespaced = true;
  static apiBase = "/apis/discovery.k8s.io/v1/endpointslices";

  addressType: string;
  endpoints: EndpointSliceEndpoint[];
  ports: EndpointSlicePort[];

  getAddressType(): string {
    return this.addressType || "Unknown";
  }

  getEndpoints(): EndpointSliceEndpoint[] {
    return this.endpoints || [];
  }

  getPorts(): EndpointSlicePort[] {
    return this.ports || [];
  }

  getPortsText(): string {
    const ports = this.getPorts();
    if (!ports.length) return "-";
    return ports
      .map((p) => {
        const port = p.port ? String(p.port) : "";
        const proto = p.protocol || "TCP";
        const name = p.name ? ` (${p.name})` : "";
        return `${port}/${proto}${name}`;
      })
      .join(", ");
  }

  getReadyEndpointCount(): number {
    return this.getEndpoints().filter(
      (e) => e.conditions?.ready !== false
    ).length;
  }
}
