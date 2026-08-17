import React from "react";
import { Renderer } from "@k8slens/extensions";
import { EndpointSlice } from "../endpoint-slice";
import { endpointSliceStore } from "../endpoint-slice-store";

const {
  Component: { KubeObjectListLayout },
} = Renderer;

enum sortBy {
  name = "name",
  namespace = "namespace",
  addressType = "addressType",
  endpoints = "endpoints",
  age = "age",
}

export function EndpointSlicesPage() {
  return (
    <KubeObjectListLayout
      tableId="endpointSlicesTable"
      className="EndpointSlices"
      store={endpointSliceStore}
      sortingCallbacks={{
        [sortBy.name]: (slice: EndpointSlice) => slice.getName(),
        [sortBy.namespace]: (slice: EndpointSlice) => slice.getNs(),
        [sortBy.addressType]: (slice: EndpointSlice) => slice.getAddressType(),
        [sortBy.endpoints]: (slice: EndpointSlice) =>
          slice.getEndpoints().length,
        [sortBy.age]: (slice: EndpointSlice) =>
          slice.metadata.creationTimestamp,
      }}
      searchFilters={[
        (slice: EndpointSlice) => slice.getSearchFields(),
        (slice: EndpointSlice) => slice.getAddressType(),
      ]}
      renderHeaderTitle="EndpointSlices"
      renderTableHeader={[
        { title: "Name", className: "name", sortBy: sortBy.name },
        { title: "Namespace", className: "namespace", sortBy: sortBy.namespace },
        {
          title: "Address Type",
          className: "address-type",
          sortBy: sortBy.addressType,
        },
        {
          title: "Endpoints",
          className: "endpoints",
          sortBy: sortBy.endpoints,
        },
        { title: "Ports", className: "ports" },
        { title: "Age", className: "age", sortBy: sortBy.age },
      ]}
      renderTableContents={(slice: EndpointSlice) => [
        slice.getName(),
        slice.getNs(),
        slice.getAddressType(),
        `${slice.getReadyEndpointCount()}/${slice.getEndpoints().length}`,
        slice.getPortsText(),
        slice.getAge(),
      ]}
    />
  );
}
