import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class FoodlistDetails {
    private apiUrl = '/api/themealdb/api/json/v1/1/list.php?c=list'
    constructor(private http : HttpClient){}
    getFoodList() : Observable<any> {
        return this.http.get(this.apiUrl)
    }
}
