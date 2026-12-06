// Aguenta: corre o Turnstile e devolve o token (ou o erro) à app
(function () {
  var enviado = false;
  function avisar(m) {
    if (enviado) return;
    enviado = true;
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(m));
  }
  window.aguentaVerificar = function () {
    window.turnstile.render('#w', {
      sitekey: '0x4AAAAAAGjI_4xgNBnPoH06',
      language: /[?&]l=en/.test(location.search) ? 'en' : 'pt',
      callback: function (token) { avisar({ token: token }); },
      'error-callback': function (codigo) { avisar({ erro: String(codigo) }); return true; },
      'timeout-callback': function () { avisar({ erro: 'tempo' }); },
      'unsupported-callback': function () { avisar({ erro: 'nao-suportado' }); }
    });
  };
})();
