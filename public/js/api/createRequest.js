/**
 * Основная функция для совершения запросов
 * на сервер.
 * */
const createRequest = (options = {}) => {
  const url = options.url;
  const method = options.method ? options.method.toUpperCase() : "GET";
  const data = options.data || null;
  const callback = options.callback || function () {};

  if (!url) {
    callback(new Error("URL не указан"));
    return;
  }

  const xhr = new XMLHttpRequest();
  xhr.responseType = "json";

  let finalUrl = url;
  let body = null;

  if (method === "GET") {
    const params = [];
    for (let key in data) {
      params.push(key + "=" + data[key]);
    }
    if (params.length > 0) {
      finalUrl += "?" + params.join("&");
    }
  } else {
    
    body = new FormData();
    for (let key in data) {
      body.append(key, data[key]);
    }
  }

  try {
    xhr.open(method, finalUrl);

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        callback(null, xhr.response);
      } else {
        callback(new Error("HTTP ошибка " + xhr.status), xhr.response);
      }
    };

    xhr.onerror = function () {
      callback(new Error("Ошибка сети"));
    };

    xhr.send(body);
  } catch (err) {
    callback(err);
  }
};
