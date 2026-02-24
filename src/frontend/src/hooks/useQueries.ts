import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { PropertyListing, Testimonial, Branch, PropertyType } from '../backend';

// Properties
export function useGetAllProperties() {
  const { actor, isFetching } = useActor();

  return useQuery<PropertyListing[]>({
    queryKey: ['properties'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProperties();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPropertyListing(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<PropertyListing>({
    queryKey: ['property', id.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getPropertyListing(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchProperties(
  location: string | null,
  propertyType: PropertyType | null,
  minPrice: bigint | null,
  maxPrice: bigint | null,
  bedrooms: bigint | null
) {
  const { actor, isFetching } = useActor();

  return useQuery<PropertyListing[]>({
    queryKey: ['properties', 'search', location, propertyType, minPrice?.toString(), maxPrice?.toString(), bedrooms?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchProperties(location, propertyType, minPrice, maxPrice, bedrooms);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPropertyListing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      price: bigint;
      location: string;
      propertyType: PropertyType;
      bedrooms: bigint;
      bathrooms: bigint;
      squareFootage: bigint;
      images: string[];
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addPropertyListing(
        data.title,
        data.description,
        data.price,
        data.location,
        data.propertyType,
        data.bedrooms,
        data.bathrooms,
        data.squareFootage,
        data.images
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] });
    },
  });
}

// Testimonials
export function useGetTestimonials() {
  const { actor, isFetching } = useActor();

  return useQuery<Testimonial[]>({
    queryKey: ['testimonials'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      rating: bigint;
      reviewText: string;
      profileImage: string | null;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addTestimonial(data.name, data.rating, data.reviewText, data.profileImage);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });
}

// Branches
export function useGetAllBranches() {
  const { actor, isFetching } = useActor();

  return useQuery<Branch[]>({
    queryKey: ['branches'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBranches();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBranch() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { city: string; address: string; contactInfo: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addBranch(data.city, data.address, data.contactInfo);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['branches'] });
    },
  });
}
