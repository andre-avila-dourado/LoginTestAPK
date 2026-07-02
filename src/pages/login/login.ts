import { Component } from '@angular/core';
import { IonicPage, NavController, LoadingController } from 'ionic-angular';
import { FormBuilder, Validators } from '@angular/forms';
import { EmailValidator } from '../validators/email';
import { AuthdataProvider } from '../../providers/authdata/authdata';
import {  ToastController  } from 'ionic-angular';
import { HomePage } from'../home/home';

@IonicPage()
@Component({
  selector: 'page-login',
  templateUrl: 'login.html',
})
export class LoginPage {

  public loginForm;
  public loading: any;


  constructor(
    public navCtrl: NavController,
    public formBuilder: FormBuilder,
    public toastCtrl: ToastController,
    public loadingCtrl: LoadingController,
    public authdataprovider: AuthdataProvider
    ) {
      this.loginForm = formBuilder.group({
        email: ['', Validators.compose([Validators.required, EmailValidator.isValid])],
        password: ['', Validators.compose([Validators.minLength(6), Validators.required])]
      });
  }

  private presentToast(text) {
    let toast = this.toastCtrl.create({
      message: text,
      duration: 3000,
      position: 'top',
      cssClass: 'changeToast'
    });
    toast.present();
  }

  loginUser(): void {
    if (!this.loginForm.valid) {
        this.presentToast('Erro you not login system.');
    } else {
      this.authdataprovider.loginUser(this.loginForm.value.email, this.loginForm.value.password).then(authData => {
          this.loading.dismiss().then(() => {
            this.navCtrl.setRoot(HomePage);
          });
        }, error => {
          this.presentToast('Error in your athentication, tray again.');
        });
        this.loading = this.loadingCtrl.create({ content: 'Please wait...' });
        this.loading.present();
    }
  }

  createUser(){
    this.presentToast('Create your page to Signup Users.');
    return false;
  }

  resetPassword(){
    this.presentToast('Create your page to Reset Password Users.');
    return false;
  }

}
