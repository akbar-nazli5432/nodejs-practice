function sendJson(res, statusCode, data) {
    const body = JSON.stringify(data);
    res.writeHead(statusCode, {
        'Content-type':'applucation/json',
        'Content-length': Buffer.byteLength(body)
    })
    res.end(body);

}

function sendText(res, statusCode, text) {
    res.writeHead(statusCode, {
        'Content-type':'text/plain',
        'Content-length': Buffer.byteLength(text)
    })
    res.end(text);

}   

module.exports = { sendJson, sendText };