import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Branch {
    contactInfo: string;
    city: string;
    address: string;
}
export interface PropertyListing {
    id: bigint;
    title: string;
    propertyType: PropertyType;
    bedrooms: bigint;
    description: string;
    squareFootage: bigint;
    bathrooms: bigint;
    price: bigint;
    location: string;
    images: Array<string>;
}
export interface Testimonial {
    profileImage?: string;
    name: string;
    reviewText: string;
    rating: bigint;
}
export enum PropertyType {
    commercial = "commercial",
    residential = "residential"
}
export interface backendInterface {
    addBranch(city: string, address: string, contactInfo: string): Promise<void>;
    addPropertyListing(title: string, description: string, price: bigint, location: string, propertyType: PropertyType, bedrooms: bigint, bathrooms: bigint, squareFootage: bigint, images: Array<string>): Promise<bigint>;
    addTestimonial(name: string, rating: bigint, reviewText: string, profileImage: string | null): Promise<void>;
    getAllBranches(): Promise<Array<Branch>>;
    getAllProperties(): Promise<Array<PropertyListing>>;
    getPropertyListing(id: bigint): Promise<PropertyListing>;
    getTestimonials(): Promise<Array<Testimonial>>;
    searchProperties(location: string | null, propertyType: PropertyType | null, minPrice: bigint | null, maxPrice: bigint | null, bedrooms: bigint | null): Promise<Array<PropertyListing>>;
}
