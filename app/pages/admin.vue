<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import { FetchError } from "ofetch";
import { movieSchema, type Movie, type MovieInput } from "~/types/movies";

definePageMeta({
  middleware: ["auth"],
});

type Schema = MovieInput;

const toast = useToast();

const state = reactive<Partial<Schema>>({
  nombre: undefined,
  year: undefined,
  genero: undefined,
  director: undefined,
  presupuesto: undefined,
  productora: undefined,
  portada: undefined,
});

const editingMovie = ref<Movie | null>(null);

const { data: movies, pending, refresh } = await useFetch<Movie[]>("/api/movies", {
  lazy: true,
});

function resetForm() {
  state.nombre = undefined;
  state.year = undefined;
  state.genero = undefined;
  state.director = undefined;
  state.presupuesto = undefined;
  state.productora = undefined;
  state.portada = undefined;
  editingMovie.value = null;
}

function startEdit(movie: Movie) {
  editingMovie.value = movie;
  state.nombre = movie.nombre;
  state.year = movie.year;
  state.genero = movie.genero;
  state.director = movie.director;
  state.presupuesto = movie.presupuesto;
  state.productora = movie.productora;
  state.portada = movie.portada ?? "";
}

async function onSubmit(event: FormSubmitEvent<Schema>) {
  try {
    if (editingMovie.value) {
      await $fetch(`/api/movies/${editingMovie.value.id}`, {
        method: "PUT",
        body: event.data,
      });
      toast.add({
        title: "Pel·lícula actualitzada",
        description: "S'ha actualitzat correctament.",
        color: "success",
      });
    } else {
      await $fetch("/api/movies", {
        method: "POST",
        body: event.data,
      });
      toast.add({
        title: "Pel·lícula creada",
        description: "S'ha afegit correctament.",
        color: "success",
      });
    }

    resetForm();
    await refresh();
  } catch (error) {
    if (error instanceof FetchError) {
      toast.add({
        title: "Error desant la pel·lícula",
        description: error.data?.message ?? "Hi ha hagut un problema.",
        color: "error",
      });
    } else {
      toast.add({
        title: "Error desant la pel·lícula",
        description: "Hi ha hagut un problema inesperat.",
        color: "error",
      });
    }
  }
}

async function deleteMovie(id: number) {
  try {
    await $fetch(`/api/movies/${id}`, {
      method: "DELETE",
    });
    toast.add({
      title: "Pel·lícula eliminada",
      description: "S'ha eliminat correctament.",
      color: "success",
    });
    await refresh();
  } catch {
    toast.add({
      title: "Error eliminant la pel·lícula",
      description: "Hi ha hagut un problema inesperat.",
      color: "error",
    });
  }
}

const seeding = ref(false);
async function carregarExemple() {
  seeding.value = true;
  try {
    const res = await $fetch<{ count: number }>("/api/seed-movies", { method: "POST" });
    toast.add({
      title: "Pel·lícules d'exemple carregades",
      description: `S'han afegit ${res.count} pel·lícules.`,
      color: "success",
    });
    await refresh();
  } catch {
    toast.add({
      title: "Error",
      description: "No s'han pogut carregar les pel·lícules d'exemple.",
      color: "error",
    });
  } finally {
    seeding.value = false;
  }
}
</script>

<template>
  <div class="max-w-5xl mx-auto my-10 space-y-8">
    <h1 class="text-3xl font-semibold text-center">Dashboard de pel·lícules</h1>

    <div class="grid gap-6 lg:grid-cols-2">
      <UCard>
        <template #header>
          <h2 class="text-xl font-medium">
            {{ editingMovie ? "Editar pel·lícula" : "Afegir nova pel·lícula" }}
          </h2>
        </template>

        <UForm :schema="movieSchema" :state="state" class="space-y-4" @submit="onSubmit">
          <UFormField label="Nom" name="nombre">
            <UInput v-model="state.nombre" class="w-full" />
          </UFormField>

          <UFormField label="Any" name="year">
            <UInput v-model="state.year" type="number" class="w-full" />
          </UFormField>

          <UFormField label="Gènere" name="genero">
            <UInput v-model="state.genero" class="w-full" />
          </UFormField>

          <UFormField label="Director" name="director">
            <UInput v-model="state.director" class="w-full" />
          </UFormField>

          <UFormField label="Pressupost" name="presupuesto">
            <UInput v-model="state.presupuesto" type="number" class="w-full" />
          </UFormField>

          <UFormField label="Productora" name="productora">
            <UInput v-model="state.productora" class="w-full" />
          </UFormField>

          <UFormField label="URL portada" name="portada">
            <UInput v-model="state.portada" type="url" placeholder="https://..." class="w-full" />
          </UFormField>

          <div class="flex gap-2">
            <UButton type="submit">
              {{ editingMovie ? "Actualitzar" : "Afegir" }}
            </UButton>
            <UButton v-if="editingMovie" variant="ghost" color="gray" @click="resetForm">
              Cancel·lar
            </UButton>
          </div>
        </UForm>
      </UCard>

      <UCard>
        <template #header>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-xl font-medium">Les meves pel·lícules</h2>
            <div class="flex gap-2">
              <UButton
                size="xs"
                variant="soft"
                :loading="seeding"
                @click="carregarExemple"
              >
                Carregar pel·lícules d'exemple
              </UButton>
              <UButton
                v-if="editingMovie"
                size="xs"
                variant="outline"
                color="gray"
                @click="resetForm"
              >
                Nova pel·lícula
              </UButton>
            </div>
          </div>
        </template>

        <div v-if="pending && !movies">
          <p class="text-sm text-gray-500">Carregant pel·lícules...</p>
        </div>

        <div v-else-if="movies && movies.length">
          <ul class="space-y-3">
            <li
              v-for="movie in movies"
              :key="movie.id"
              class="flex items-start justify-between gap-3 border rounded-md p-3"
            >
              <div class="flex gap-3 min-w-0">
                <img
                  v-if="movie.portada"
                  :src="movie.portada"
                  :alt="movie.nombre"
                  class="w-14 h-20 object-cover rounded shrink-0 bg-gray-200"
                  loading="lazy"
                  @error="($event.target as HTMLImageElement).style.display = 'none'"
                >
                <div
                  v-else
                  class="w-14 h-20 rounded shrink-0 bg-gray-200 flex items-center justify-center text-gray-400 text-xs"
                >
                  Sin imagen
                </div>
                <div class="min-w-0">
                  <p class="font-semibold">
                    {{ movie.nombre }} ({{ movie.year }})
                  </p>
                  <p class="text-sm text-gray-600">
                    {{ movie.genero }} · Dir. {{ movie.director }}
                  </p>
                  <p class="text-xs text-gray-500">
                    Pressupost:
                    {{ movie.presupuesto.toLocaleString() }}
                    ·
                    {{ movie.productora }}
                  </p>
                </div>
              </div>

              <div class="flex flex-col gap-2 shrink-0">
                <UButton size="xs" @click="startEdit(movie)"> Editar </UButton>
                <UButton
                  size="xs"
                  color="red"
                  variant="outline"
                  @click="deleteMovie(movie.id)"
                >
                  Eliminar
                </UButton>
              </div>
            </li>
          </ul>
        </div>

        <div v-else>
          <p class="text-sm text-gray-500">
            Encara no tens cap pel·lícula. Afegeix-ne una amb el formulari de l'esquerra.
          </p>
        </div>
      </UCard>
    </div>
  </div>
</template>
