import { clone, wait } from "./mockStore";
import { districts } from "./mockData";

const KpiMasterAPI = {
  getAllDistricts: () => wait(clone(districts)),
};

export default KpiMasterAPI;
