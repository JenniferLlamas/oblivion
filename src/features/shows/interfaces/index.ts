export namespace Shows {
  export interface UpcomingShow {
    nombre: string;
    descripcion: string;
    fecha: string;
    dateTime: string;
    url: string;
  }

  export interface ShowPoster {
    src: string;
    alt: string;
  }
}
