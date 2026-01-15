class oncePopupWindow {
  constructor() {

    this.modalWindow = document.getElementById('subscribe-modal');
    this.closeBtn = document.querySelector('.modal__close');

		this.mainListeners();
  };

  mainListeners() {

    window.removeEventListener('load', this.onLoadHandler);
    window.addEventListener('load', (e) => this.onLoadHandler(e));
  };

	modalListeners() {

    this.closeBtn.removeEventListener('click', this.onClickHandler);
    this.closeBtn.addEventListener('click', (e) => this.onClickHandler(e));
  };

  onLoadHandler(event) {

    event.preventDefault();

		let firstShow = this.getCookie('firstShow');

		if (!firstShow) {
      this.modalWindow.classList.add('modal_active');
			this.setCookie('firstShow', '1', {secure: true, 'max-age': 36000});
		} else if (firstShow === '1') {
      this.modalWindow.classList.add('modal_active');
		};
		this.modalListeners();
  };
	onClickHandler(event) {

    event.preventDefault();

    this.modalWindow.classList.remove('modal_active');
		this.setCookie('firstShow', '0', {secure: true, 'max-age': 36000});
  };

  getCookie(name) {
    let matches = document.cookie.match(new RegExp(
      "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    return matches ? decodeURIComponent(matches[1]) : undefined;
  };

  setCookie(name, value, options = {}) {
    options = {
      path: '/',
      // при необходимости добавьте другие значения по умолчанию
      ...options
    };

    if (options.expires instanceof Date) {
      options.expires = options.expires.toUTCString();
    };

    let updatedCookie = encodeURIComponent(name) + "=" + encodeURIComponent(value);

    for (let optionKey in options) {
      
			updatedCookie += "; " + optionKey;
      let optionValue = options[optionKey];
      
			if (optionValue !== true) {
        updatedCookie += "=" + optionValue;
      };
    };
    document.cookie = updatedCookie;
  };

	deleteCookie(name) {
    this.setCookie(name, "", {
      'max-age': -1
    })
  };
};

new oncePopupWindow();
