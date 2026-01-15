class textEditor {
  constructor() {

    this.textArea = document.getElementById('editor');
    this.clearBtn = document.getElementById('clear__btn');

    this.restoreData();
    this.listeners();    
  };

  listeners() {

    this.clearBtn.removeEventListener('click', this.onClickHandler);
    this.clearBtn.addEventListener('click', (e) => this.onClickHandler(e));

    this.textArea.removeEventListener('change', this.onChangeHandler);
    this.textArea.addEventListener('change', (e) => this.onChangeHandler(e));
  };

  onClickHandler(event) {

    event.preventDefault();

    this.textArea.value = '';
    localStorage.setItem('editorData', '');
  };

  onChangeHandler(event) {

    event.preventDefault();

    localStorage.setItem('editorData', this.textArea.value);
  };

  restoreData() {
  
    this.textArea.value = localStorage.getItem('editorData');
  };
};

new textEditor();
