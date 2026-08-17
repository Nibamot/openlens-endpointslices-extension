import React from "react";
import { Renderer } from "@k8slens/extensions";
import { CallSessionControlFunction } from "../call-session-control-function";
import { cscfStore } from "../call-session-control-function-store";

const {
  Component: { KubeObjectListLayout },
} = Renderer;

enum sortBy {
  name = "name",
  namespace = "namespace",
  cscfType = "cscfType",
  state = "state",
  pods = "pods",
  age = "age",
}

export function CallSessionControlFunctionsPage() {
  return (
    <KubeObjectListLayout
      tableId="cscfTable"
      className="CallSessionControlFunctions"
      store={cscfStore}
      sortingCallbacks={{
        [sortBy.name]: (cscf: CallSessionControlFunction) => cscf.getName(),
        [sortBy.namespace]: (cscf: CallSessionControlFunction) => cscf.getNs(),
        [sortBy.cscfType]: (cscf: CallSessionControlFunction) => cscf.getCSCFType(),
        [sortBy.state]: (cscf: CallSessionControlFunction) => cscf.getCurrentState(),
        [sortBy.age]: (cscf: CallSessionControlFunction) => cscf.metadata.creationTimestamp,
      }}
      searchFilters={[
        (cscf: CallSessionControlFunction) => cscf.getSearchFields(),
        (cscf: CallSessionControlFunction) => cscf.getCSCFType(),
        (cscf: CallSessionControlFunction) => cscf.getCurrentState(),
      ]}
      renderHeaderTitle="Call Session Control Functions"
      renderTableHeader={[
        { title: "Name", className: "name", sortBy: sortBy.name },
        { title: "Namespace", className: "namespace", sortBy: sortBy.namespace },
        { title: "CSCF Type", className: "cscf-type", sortBy: sortBy.cscfType },
        { title: "State", className: "state", sortBy: sortBy.state },
        { title: "Ready Pods", className: "ready-pods", sortBy: sortBy.pods },
        { title: "Age", className: "age", sortBy: sortBy.age },
      ]}
      renderTableContents={(cscf: CallSessionControlFunction) => [
        cscf.getName(),
        cscf.getNs(),
        cscf.getCSCFType(),
        cscf.getCurrentState(),
        cscf.getReadyPods(),
        cscf.getAge(),
      ]}
    />
  );
}
