class LogOn {
  constructor() {

    this.url = 'https://students.netoservices.ru/nestjs-backend/auth';
    this.options = {      
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: null,
      mode: 'cors'
    };
    this.form = document.getElementById('signin__form');
    this.logoffBtn = document.getElementById('logoff__btn');
    this.welcomeUser = document.getElementById('welcome');

    if (localStorage.getItem('user_id')) {
      this.welcome(localStorage.getItem('user_id'));
    };
    
    this.listeners();
  };

  listeners() {

    this.logoffBtn.removeEventListener('click', this.onClickHandler);
    this.logoffBtn.addEventListener('click', (e) => this.onClickHandler(e));

    this.form.removeEventListener('submit', this.onSubmitHandler);
    this.form.addEventListener('submit', (e) => this.onSubmitHandler(e));    
  };

  onClickHandler(event) {
    
    const formData = new FormData(this.form);

    event.preventDefault();

    document.getElementById('signin').classList.add('signin_active');
    this.welcomeUser.classList.remove('welcome_active');
    localStorage.clear();
    this.clearForm();
  };

  onSubmitHandler(event) {

    const formData = new FormData(this.form);

    event.preventDefault();

    this.options.body = JSON.stringify({'login': formData.get('login'), 'password': formData.get('password')});
    this.clearForm();
    this.sendForm(this.url, this.options);   
  };

  async sendForm(url, options) {

    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        throw new Error("HTTP " + response.status);        
      };
      
      const result = await response.json();
      this.signIn(result); 
    } catch (err) {
      console.log(`${err.name}: ${err.message}`);
    };
  };

  signIn(result) {
    if (result.success) {
      localStorage.setItem('user_id', result.user_id);
      this.welcome(result.user_id);
    } else {
      alert('Неверный логин/пароль');
    };
  };

  welcome(user_id) {
    document.getElementById('signin').classList.remove('signin_active');
    this.welcomeUser.classList.add('welcome_active');
    document.getElementById('user_id').textContent = user_id;
  };
  
  clearForm() {
    [...document.querySelectorAll('.control')].forEach(item => item.value = '');    
  };
};

new LogOn();