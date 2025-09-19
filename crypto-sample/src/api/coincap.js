const BASE = "https://api.coincap.io/v3";
const API_KEY = "9398259d3414154337c16d224ea6a31d49511af4b30aa875f18523fc67e4659e"; 


const fetchAssets = async (limit = 20) => {
  try {
    const resp = await fetch(`${BASE}/assets?limit=${limit}`, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    if (!resp.ok) {
      throw new Error(`HTTP error! status: ${resp.status} ${resp.statusText}`);
    }

    const json = await resp.json();
    return json.data;
  } catch (err) {
    console.error("fetchAssets error:", err);
    throw err; 
  }
};

export default fetchAssets;

export async function fetchAssetHistory(id, interval = "d1") {
  try {
 const resp = await fetch(`${BASE}/assets/${id}/history?interval=${interval}`, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    if (!resp.ok) {
      throw new Error(`HTTP error! status: ${resp.status} ${resp.statusText}`);
    }

    const json = await resp.json();
    return json.data;
  } catch (err) {
    console.error("fetchAssetHistory error:", err);
    throw err;
  }
}
