import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {

  demandData: any[] = [];
  filteredDemandData: any[] = [];
  searchTerm: string;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.getDemand().subscribe(data => {
      this.demandData = data;
      this.filteredDemandData = data;
    });
  }

  getDemand() {
    return this.http.get<any>("http://localhost:3000/demandc/").pipe(
      map(demandData => demandData.filter(demande =>
        (demande.status === 'Refusé' || demande.status === 'Approuvé') && demande.author === sessionStorage.getItem('name')
      ))      
    );
  }

}
