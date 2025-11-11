function fn_ValForm() {
      var sMsg = "";
      var emailPattern = /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i;

      if (document.getElementById("name").value == "") {
        sMsg += "\n* Anda belum mengisikan nama";
      }
      if (document.getElementById("email").value == "") {
        sMsg += "\n* Anda belum mengisikan email";
      }
      if (document.getElementById("message").value == "") {
        sMsg += "\n* Anda belum mengisikan pesan";
      }
      if (!emailPattern.test(document.getElementById("email").value)) {
        sMsg += "\n* Format email salah";
      }

      if (sMsg != "") {
        alert("Peringatan:\n" + sMsg);
        return false;
      } else {
        return true;
      }
    }