
<script setup>
import { ref, computed, onMounted } from "vue";

const API_URL = "http://localhost:3000/api/notes";

const notes = ref([]);
const loading = ref(false);
const activeSection = ref("dashboard");
const searchQuery = ref("");
const showForm = ref(false);
const editingId = ref(null);

const form = ref({
  title: "",
  content: "",
});

const showMessageModal = ref(false);
const messageTitle = ref("");
const messageText = ref("");

const showDeleteModal = ref(false);
const selectedNoteId = ref(null);

async function fetchNotes() {
  try {
    loading.value = true;

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch notes");
    }

    notes.value = await response.json();
  } catch (error) {
    console.error("Error fetching notes:", error);
    alert("Unable to connect to the server.");
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchNotes();
});

const filteredNotes = computed(() => {
  return notes.value.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.value.toLowerCase()),
  );
});

function openCreateForm() {
  editingId.value = null;
  form.value = { title: "", content: "" };
  showForm.value = true;
}

function navigateTo(section) {
  activeSection.value = section;

  if (section === "dashboard") {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  } else {
    document.getElementById("my-notes")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

function openEditForm(note) {
  editingId.value = note.id;
  form.value = {
    title: note.title,
    content: note.content,
  };
  showForm.value = true;
}

function showFriendlyMessage(title, message) {
  messageTitle.value = title;
  messageText.value = message;
  showMessageModal.value = true;
}

async function saveNote() {
  if (!form.value.title.trim()) {
    showFriendlyMessage(
      "Oops! One little thing ✨",
      "Looks like your note is missing a title. Give it a name before saving!",
    );
    return;
  }

  const noteData = {
    title: form.value.title.trim(),
    content: form.value.content.trim(),
  };

  try {
    let response;

    if (editingId.value !== null) {
      response = await fetch(`${API_URL}/${editingId.value}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(noteData),
      });
    } else {
      response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(noteData),
      });
    }

    if (!response.ok) {
      throw new Error("Failed to save note");
    }

    await fetchNotes();
    showForm.value = false;
  } catch (error) {
    console.error("Error saving note:", error);
    alert("Unable to save note. Please try again.");
  }
}

function deleteNote(id) {
  selectedNoteId.value = id;
  showDeleteModal.value = true;
}

async function confirmDelete() {
  try {
    const response = await fetch(
      `${API_URL}/${selectedNoteId.value}`,
      {
        method: "DELETE",
      },
    );

    if (!response.ok) {
      throw new Error("Failed to delete note");
    }

    await fetchNotes();

    showDeleteModal.value = false;
    selectedNoteId.value = null;
  } catch (error) {
    console.error("Error deleting note:", error);
    alert("Unable to delete note. Please try again.");
  }
}
</script>

<template>
  <div class="app">
    <aside class="sidebar">
      <h2 class="logo">jot<span>.</span></h2>

      <p class="menu-label">MENU</p>

      <div
        class="nav-item"
        :class="{ active: activeSection === 'dashboard' }"
        @click="navigateTo('dashboard')"
      >
        ▦ Dashboard
      </div>

      <div
        class="nav-item"
        :class="{ active: activeSection === 'notes' }"
        @click="navigateTo('notes')"
      >
        ▤ My Notes
      </div>

      <div class="sidebar-footer">
        <p>Simple. Organised. Productive.</p>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <span>Workspace / Dashboard</span>
        <span class="avatar">J</span>
      </header>

      <section class="content">
        <div class="welcome">
          <div>
            <p class="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>Good day! 👋</h1>
            <p class="subtitle">
              Keep your thoughts organised in one place.
            </p>
          </div>

          <button class="create-btn" @click="openCreateForm">
            + Create Note
          </button>
        </div>

        <div class="stats">
          <div class="stat-card">
            <span>Total Notes</span>
            <h2>{{ notes.length }}</h2>
          </div>

          <div class="stat-card">
            <span>Workspace</span>
            <h2>My Notes</h2>
          </div>
        </div>

        <div id="my-notes" class="notes-header">
          <div>
            <h2>My Notes</h2>
            <p>Your saved thoughts and ideas.</p>
          </div>

          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search notes..."
            class="search"
          />
        </div>

        <div v-if="filteredNotes.length" class="notes-grid">
          <article
            v-for="note in filteredNotes"
            :key="note.id"
            class="note-card"
          >
            <div class="note-top">
              <span class="note-icon">▤</span>
              <span class="note-date">{{ note.date }}</span>
            </div>

            <h3>{{ note.title }}</h3>
            <p>{{ note.content }}</p>

            <div class="note-actions">
              <button @click="openEditForm(note)">Edit</button>

              <button
                class="delete-btn"
                @click="deleteNote(note.id)"
              >
                Delete
              </button>
            </div>
          </article>
        </div>

        <div v-else class="empty-state">
          <h3>No notes found</h3>
          <p>Create a new note or try another search.</p>
        </div>
      </section>
    </main>

    <!-- Create / Edit Note Modal -->
    <div v-if="showForm" class="modal-overlay">
      <div class="modal">
        <h2>
          {{ editingId !== null ? "Edit Note" : "Create New Note" }}
        </h2>

        <form @submit.prevent="saveNote">
          <label>Title</label>
          <input
            v-model="form.title"
            placeholder="Enter note title..."
          />

          <label>Content</label>
          <textarea
            v-model="form.content"
            placeholder="Write your thoughts here..."
            rows="6"
          ></textarea>

          <div class="modal-actions">
            <button
              type="button"
              class="cancel-btn"
              @click="showForm = false"
            >
              Cancel
            </button>

            <button type="submit" class="create-btn">
              Save Note
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Friendly Validation Modal -->
    <div v-if="showMessageModal" class="modal-overlay">
      <div class="modal">
        <h2>{{ messageTitle }}</h2>
        <p>{{ messageText }}</p>

        <div class="modal-actions">
          <button
            class="create-btn"
            @click="showMessageModal = false"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="showDeleteModal" class="modal-overlay">
      <div class="modal">
        <h2>Ready to let this one go?</h2>

        <p>
          Are you sure you want to delete this note?
          You won't be able to get it back.
        </p>

        <div class="modal-actions">
          <button
            type="button"
            class="cancel-btn"
            @click="showDeleteModal = false"
          >
            Keep it
          </button>

          <button
            type="button"
            class="delete-confirm-btn"
            @click="confirmDelete"
          >
            Delete Note
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
