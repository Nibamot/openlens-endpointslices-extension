import { Renderer } from "@k8slens/extensions";

export interface CSCFSpec {
  CSCFType?: string;
  externalDomain?: string[];
  externalDomainXCAP?: string[];
  [key: string]: any;
}

export interface CSCFStatus {
  currentState?: string;
  readyPods?: number;
  readyServices?: number;
  replicas?: number;
  selector?: string;
}

export class CallSessionControlFunction extends Renderer.K8sApi.KubeObject {
  static kind = "CallSessionControlFunction";
  static namespaced = true;
  static apiBase = "/apis/ims.ngvoice.com/v1beta1/callsessioncontrolfunctions";

  spec: CSCFSpec;
  status: CSCFStatus;

  getCSCFType(): string {
    return this.spec?.CSCFType || "-";
  }

  getCurrentState(): string {
    return this.status?.currentState || "-";
  }

  getReadyPods(): string {
    const ready = this.status?.readyPods ?? 0;
    const total = this.status?.replicas ?? 0;
    return `${ready}/${total}`;
  }
}
