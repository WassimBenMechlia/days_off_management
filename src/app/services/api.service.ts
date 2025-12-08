import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import * as process from "process";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class ApiService {
  constructor(private http: HttpClient) {}
  postDemand(data: any) {
    return this.http.post<any>("http://localhost:3000/demandc/", data);
  }
  getDemand() {
    return this.http
      .get<any>("http://localhost:3000/demandc/")
      .pipe(
        map((demandData) =>
          demandData.filter(
            (demande) => demande.author === sessionStorage.getItem("name")
          )
        )
      );
  }

  putDemand(data: any, id: any) {
    return this.http.put<any>("http://localhost:3000/demandc/" + id, data);
  }
  deleteDemand(id: any) {
    return this.http.delete<any>("http://localhost:3000/demandc/" + id);
  }
  postUser(data: any) {
    return this.http.post<any>("http://localhost:3000/comments/", data);
  }
  getUser() {
    return this.http.get<any>("http://localhost:3000/comments/");
  }
  putUser(data: any, id: any) {
    return this.http.put<any>("http://localhost:3000/comments/" + id, data);
  }
  deleteUser(id: any) {
    return this.http.delete<any>("http://localhost:3000/comments/" + id);
  }
  putDemandStatus(id: any, status: string) {
    return this.http.patch<any>("http://localhost:3000/demandc/" + id, {
      status,
    });
  }
  getDemand1() {
    return this.http.get<any>("http://localhost:3000/demandc/");
  }
}
