class Email {
  sendEmail(){
    console.log('send email');
  }
}

class SendSMS {
  sendsSMS() {
    console.log('send sms');
  }
}

class Telegram {
  push() {
    console.log('push');
  }
}

class INotify {
  notify() { 
  }
}

class EmailAdapter extends INotify {
  constructor(email) {
    this.email = email
  }

  notify(){
    this.email.sendEmail()
  }
}
class SmsAdapter extends INotify {
  constructor(sms) {
    this.sms = sms
  }

  notify(){
    this.sms.sendsSMS()
  }
}
class TelegramAdapter extends INotify {
  constructor(telegram) {
    this.telegram = telegram
  }

  notify(){
    this.telegram.push()
  }
}



const email = new Email()
const sms = new SendSMS()
const telegram = new Telegram()
email.sendEmail()
sms.sendsSMS()
telegram.push()