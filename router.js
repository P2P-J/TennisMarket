function route(pathname, handle, response, productId) {
  console.log("pathname : " + pathname);

  if (typeof handle[pathname] == "function") {
    handle[pathname](response, productId); //핸들러 객체에서 pathname에 해당하는 함수를 호출
  } else {
    response.writeHead(404, { "Content-Type": "text/html" });
    response.write("Not found");
    response.end();
  }
}
exports.route = route;
