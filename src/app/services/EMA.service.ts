import { Injectable } from '@angular/core';
import { AreasEma, Ema, EmaEntidad, LaboratorioEma, LabsPorEstado, LabsPorEstadoYArea, LabsPorEstadoYRama, LabsPorEtiqueta } from '../interfaces/EMA.interface';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { firstValueFrom, forkJoin, map, Observable, of, tap } from 'rxjs';
import { environment } from '@environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class EMAService {
  constructor(private http: HttpClient) { }

  private apiUrlBackend = environment.apiURLBackend;


  //busca todas las entidades por razon social
  async searchAllByRazonSocial(query: string, typeLab: string, area?: string, rama?: string, estado?: string): Promise<EmaEntidad[]> {
     const response = this.http.post<EmaEntidad[]>(
      `${this.apiUrlBackend}/EMA/search-razon-social`,
      {
        query,
        typeLab,
        area,
        rama,
        estado
      }
    ).pipe(
      tap(response => {
        console.log('Acreditaciones por razon social', response);
      })
    );
    
    return await firstValueFrom(response);
  }


  //encentra todas las áreas (Magnitudes) de la ema
  async searchAllAreasEma(typeLab: string): Promise<AreasEma[]> {
   const response = this.http.post<AreasEma[]>(
      `${this.apiUrlBackend}/EMA/areas`,
      {
        typeLab,
      }
    ).pipe(
      tap(response => {
        console.log('Areas de la EMA', response);
      })
    );
    
    return await firstValueFrom(response);
  }

  //Cuenta los laboratorios por estado y área
  async contarLaboratoriosPorEstadoYArea(typeLab: string): Promise<LabsPorEstadoYArea> {
     const response = this.http.post<LabsPorEstadoYArea>(
      `${this.apiUrlBackend}/EMA/labs-area-estado`,
      {
        typeLab,
      }
    ).pipe(
      tap(response => {
        console.log('Laboratorios por estado y área', response);
      })
    );
    
    return await firstValueFrom(response);
  }


  //Metodo para buscar ramas y estados por area
  async searchRamaYEstado(area: string, typeLab: string): Promise<LabsPorEstadoYRama> {
     const response = this.http.post<LabsPorEstadoYRama>(
      `${this.apiUrlBackend}/EMA/labs-rama-estado`,
      {
        typeLab,
        area
      }
    ).pipe(
      tap(response => {
        console.log('Laboratorios por estado y área', response);
      })
    );
    
    return await firstValueFrom(response);
   
  }

  generarWord(data: { labsPorEstadoYArea: LabsPorEstadoYArea, labsPorEstadoYRama: LabsPorEstadoYRama, typeLab: string, rama: string }): Observable<Blob> {
    return this.http.post(
      `${this.apiUrlBackend}/Reportes/word`,
      data,
      {
        responseType: 'blob'
      }
    );
  }

}
