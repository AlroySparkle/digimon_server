const fs = require("fs");
const path = require("path");
const api = require("../helpers/api");
const { Success, ClientError, ServerError } = require("../helpers/status");

const is_file_exists = async (file_name) => {
  const cache_path = path.join(__dirname, "/cache/", file_name + ".json");
  try {
    const cache_exists = fs.statSync(cache_path);
    if (cache_exists) {
      const cache_file = fs.readFileSync(cache_path, "utf8");
      const today = new Date();
      const json_result = await JSON.parse(cache_file);
      if (json_result.expiresAt > today) {
        return json_result.data;
      }
      return false;
    }
  } catch (err) {
    if (err === "ENOENT") {
      return false;
    } else {
      return false;
    }
  }
};

const create_file = async (file_name, data) => {
  const cache_path = path.join(__dirname, "/cache/", file_name + ".json");
  const created_file = fs.createWriteStream(cache_path);
  created_file.write(
    JSON.stringify({
      data: data,
      expiresAt:
        new Date(new Date().setHours(0, 0, 0, 0)).getTime() +
        1 * 24 * 60 * 60 * 1000,
    })
  );
  created_file.close();
};

exports.get_digimons = async (req, res) => {
  const file_exists = await is_file_exists("digimons");
  if (file_exists) {
    return res.status(Success.OK).send(file_exists);
  }
  const digimons = await api
    .get("/digimon?pageSize=5000")
    .then((res) => res.data.content);
  res.status(Success.OK).send(digimons);
  create_file("digimons", digimons);
  return;
};

exports.get_digimon_by_id = async (req, res) => {
  const id = req.params.id;
  console.log(/^[0-9]+$/.test(id));
  if (id && /^[0-9]+$/.test(id) && parseInt(id) >= 0 && parseInt(id) <= 1488) {
    const file_exists = await is_file_exists(`digimon_${id}`);
    if (file_exists) {
      return res.status(Success.OK).send(file_exists);
    }
    const digimon = await api.get(`/digimon/${id}`).then((res) => res.data);
    res.status(Success.OK).send(digimon);
    create_file(`digimon_${id}`, digimon);
    return;
  } else {
    return res.status(ClientError.BadRequest).send("wrong ID or invalid");
  }
};
