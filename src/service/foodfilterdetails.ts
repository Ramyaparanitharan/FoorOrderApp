import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class Foodfilterdetails {
    private url = "/api/themealdb/api/json/v1/1/filter.php?c="
    constructor(private http : HttpClient){}
    filterDetails(category:string):Observable<any>{
        return this.http.get(`${this.url}${category}`)
    }
}
