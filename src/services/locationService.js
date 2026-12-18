import api from "./api";

export const shareLocation = (data) =>
  api.post("/locations/share", data);

export const stopLocationSharing = () =>
  api.post("/locations/stop");