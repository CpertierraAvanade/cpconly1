import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { DocumentEditorModule } from '@onlyoffice/document-editor-angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { OnlyOfficePageComponent } from './onlyoffice-page/onlyoffice-page.component';

@NgModule({
  declarations: [
    AppComponent,
    OnlyOfficePageComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    DocumentEditorModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
