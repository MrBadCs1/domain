
var myDomain = "https://example.com/video/"; // ใช้ชื่อ myDomain

(function() {
    var sourceTag = document.getElementById('mp'); // ใช้ชื่อ sourceTag
    if (sourceTag) {
        var currentFile = sourceTag.getAttribute('src');
        sourceTag.src = myDomain + currentFile;
    }
})();

