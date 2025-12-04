"use client";

import { FieldValues } from "react-hook-form";

export const getAllMovies = async (params?: {
  page?: number;
  limit?: number;
  searchTerm?: string;
}) => {
  try {
    const queryParams = new URLSearchParams();
    
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.searchTerm) queryParams.append("searchTerm", params.searchTerm);

    const url = `/api/admin/movies?${queryParams.toString()}`;
    
    const res = await fetch(url, {
      method: "GET",
      credentials: "include",
    });

    const result = await res.json();
    return result;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
    return { success: false, message: "An unknown error occurred" };
  }
};

export const getMovieById = async (id: string) => {
  try {
    const res = await fetch(`/api/admin/movies/${id}`, {
      method: "GET",
      credentials: "include",
    });

    const result = await res.json();
    return result;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
    return { success: false, message: "An unknown error occurred" };
  }
};

export const createMovie = async (data: FieldValues, file?: File) => {
  try {
    const formData = new FormData();
    
    formData.append("data", JSON.stringify(data));
    if (file) {
      formData.append("file", file);
    }

    const res = await fetch("/api/admin/movies", {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    const result = await res.json();
    return result;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
    return { success: false, message: "An unknown error occurred" };
  }
};

export const updateMovie = async (id: string, data: FieldValues, file?: File) => {
  try {
    const formData = new FormData();
    
    formData.append("data", JSON.stringify(data));
    if (file) {
      formData.append("file", file);
    }

    const res = await fetch(`/api/admin/movies/${id}`, {
      method: "PATCH",
      credentials: "include",
      body: formData,
    });

    const result = await res.json();
    return result;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
    return { success: false, message: "An unknown error occurred" };
  }
};

export const deleteMovie = async (id: string) => {
  try {
    const res = await fetch(`/api/admin/movies/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    const result = await res.json();
    return result;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
    return { success: false, message: "An unknown error occurred" };
  }
};

