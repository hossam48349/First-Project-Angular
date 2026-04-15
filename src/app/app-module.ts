import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './component/header/header';
import { Navbar } from './component/navbar/navbar';
import { Index } from './component/index/index';
import { Footer } from './component/footer/footer';
import { Content } from './component/content/content';

@NgModule({ //decorator 
  declarations: [App, Header, Navbar, Index, Footer, Content],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
