export interface BirthData {
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
}

export interface Alignment {
  id: string;
  planet: string;
  sign: string;
  energy: string;
  advice: string;
}

export interface AstrologySlide {
  title: string;
  description: string;
  focus: string;
}

export interface HumanDesignSlide {
  title: string;
  description: string;
  center?: string;
}

export interface LifePathSlide {
  title: string;
  description: string;
}
