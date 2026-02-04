<template>
    <!-- <v-container fluid class="d-flex flex-column pa-0 w-100 h-100 bg-primary"  max-width="1200"> -->
    <div 
        class="d-flex flex-column w-100 h-100 px-8 py-6"
        style="min-width: 350px; max-width: 1400px; margin: 0 auto;"
    >
    

    <div class="flex-shrink-0 mb-4">
        <div class="flex-shrink-0 mb-6 d-flex align-center">
        
        <template v-for="(crumb, index) in mictlanxStore.breadcrumbs" :key="index">
            
            <span 
            class="text-h4 font-weight-regular cursor-pointer breadcrumb-item"
            :class="isLast(index) ? 'text-grey-darken-2' : 'text-grey-darken-1'"
            @click="navigateTo(index)"
            >
            {{ crumb.name }}
            </span>

            <span 
            v-if="!isLast(index)" 
            class="text-h4 text-grey-lighten-2 mx-2"
            >/</span>
        </template>

        </div>

        <v-expand-transition>
            <div v-if="selectedCount > 0" class="w-100">
                <v-toolbar color="grey-lighten-4" density="compact" class="rounded-lg px-2 elevation-0">
                    
                    <v-btn icon="mdi-close" variant="text" density="comfortable" @click="clearSelection"></v-btn>
                    
                    <span class="text-subtitle-2 font-weight-medium ml-2 text-grey-darken-3">
                        {{ selectedCount }} selected
                    </span>

                    <v-spacer></v-spacer>

                    <v-tooltip location="top" text="Share">
                        <template v-slot:activator="{ props }">
                            <v-btn icon="mdi-account-plus" variant="text" color="grey-darken-2" v-bind="props"></v-btn>
                        </template>
                    </v-tooltip>

                    <v-tooltip location="top" text="Download">
                        <template v-slot:activator="{ props }">
                            <v-btn icon="mdi-download" variant="text" color="grey-darken-2" v-bind="props" @click="handleBulkDownload"></v-btn>
                        </template>
                    </v-tooltip>

                    <v-tooltip location="top" text="Delete">
                        <template v-slot:activator="{ props }">
                            <v-btn icon="mdi-delete" variant="text" color="grey-darken-2" v-bind="props" @click="handleBulkDelete"></v-btn>
                        </template>
                    </v-tooltip>

                    <v-tooltip location="top" text="Copy Link">
                        <template v-slot:activator="{ props }">
                            <v-btn icon="mdi-link" variant="text" color="grey-darken-2" v-bind="props"></v-btn>
                        </template>
                    </v-tooltip>

                    <v-menu>
                        <template v-slot:activator="{ props }">
                            <v-btn icon="mdi-dots-vertical" variant="text" color="grey-darken-2" v-bind="props"></v-btn>
                        </template>
                        <v-list density="compact">
                            <v-list-item value="rename" prepend-icon="mdi-pencil">
                                <v-list-item-title>Rename</v-list-item-title>
                            </v-list-item>
                            <v-list-item value="move" prepend-icon="mdi-folder-move">
                                <v-list-item-title>Move to...</v-list-item-title>
                            </v-list-item>
                        </v-list>
                    </v-menu>

                </v-toolbar>
            </div>
        </v-expand-transition>
    </div>

    <div
        class="bg-x flex-grow-1 overflow-y-auto custom-scrollbar pr-3 position-relative"
        @dragover.prevent="onDragOver"
        @dragleave.prevent="onDragLeave"
        @drop.prevent="onDrop"
    >
        <DropZone v-if="isDragging" />

        <v-row>
            <v-col
                v-for="(file, i) in currentFiles"
                :key="i"
                cols="6"   
                sm="4"    
                md="3"    
                lg="2"
            >
                <v-card
                class="d-flex flex-column align-center justify-center py-6 px-2 file-card elevation-0 bg-transparent cursor-pointer"
                :class="selectedIds.has(file.node_id) ? 'bg-blue-lighten-5 border-selected' : 'bg-transparent'"
                rounded="lg"
                @click="(event: MouseEvent) => handleSelection(file, event)"
                @dblclick="handleDoubleClick(file)"
                @contextmenu="onContextMenu($event, file)"
                >
                <v-icon
                    :icon="getFileIconByExtension(getExtensionByXNode(file)).icon"
                    :color="getFileIconByExtension(getExtensionByXNode(file)).color"
                    size="85"
                    class="mb-3"
                ></v-icon>

                <span class="text-subtitle-1 font-weight-medium text-grey-darken-3">
                    {{ file.name }}
                </span>
                </v-card>
            </v-col>
        </v-row>
    </div>

<v-menu
      v-model="showContextMenu"
      :target="[contextMenuX, contextMenuY]"
      location="bottom end" 
      absolute
      offset="5"
    >
      <v-list density="compact" width="200" class="rounded-lg elevation-4">
        
        <v-list-item value="download" @click="handleMenuDownload"">
            <template v-slot:prepend>
                <v-icon icon="mdi-download" size="small" class="mr-2 text-grey-darken-1"></v-icon>
            </template>
            <v-list-item-title class="text-body-2">Download</v-list-item-title>
        </v-list-item>

        <v-list-item value="rename" @click="handleMenuRename" :disabled="!isSingleSelection">
            <template v-slot:prepend>
                <v-icon icon="mdi-pencil" size="small" class="mr-2 text-grey-darken-1"></v-icon>
            </template>
            <v-list-item-title class="text-body-2">Rename</v-list-item-title>
        </v-list-item>

        <v-divider class="my-1"></v-divider>

        <v-list-item value="share">
            <template v-slot:prepend>
                <v-icon icon="mdi-account-plus" size="small" class="mr-2 text-grey-darken-1"></v-icon>
            </template>
            <v-list-item-title class="text-body-2">Share</v-list-item-title>
        </v-list-item>

        <v-list-item value="organize">
            <template v-slot:prepend>
                <v-icon icon="mdi-folder-move" size="small" class="mr-2 text-grey-darken-1"></v-icon>
            </template>
            <v-list-item-title class="text-body-2">Organize</v-list-item-title>
        </v-list-item>

        <v-divider class="my-1"></v-divider>

        <v-list-item value="trash" @click="handleMenuDelete">
            <template v-slot:prepend>
                <v-icon icon="mdi-delete" size="small" class="mr-2 text-grey-darken-1"></v-icon>
            </template>
            <v-list-item-title class="text-body-2">Move to trash</v-list-item-title>
        </v-list-item>

      </v-list>
    </v-menu>
    <v-dialog v-model="showPreviewModal" max-width="800">
        <v-card v-if="activeFile" rounded="xl">
            <v-toolbar flat color="transparent" density="compact">
                <v-toolbar-title class="text-body-1 font-weight-bold">
                    {{ activeFile.name }}
                </v-toolbar-title>
                <v-spacer></v-spacer>
                <v-btn icon="mdi-close" variant="text" @click="showPreviewModal = false"></v-btn>
            </v-toolbar>

            <v-card-text class="pa-0">
                <v-container class="bg-grey-lighten-4 d-flex align-center justify-center" style="min-height: 400px;">
                    
                    <v-img 
                        v-if="isImage"
                        :src="activeFile.thumbnail_url || 'https://via.placeholder.com/400'" 
                        max-height="500"
                        contain
                    ></v-img>

                    <div v-else class="text-center">
                        <v-icon size="80" color="grey">mdi-file-question</v-icon>
                        <h3 class="text-h6 text-grey-darken-1 mt-4">Preview not available</h3>
                        <p class="text-body-2 text-grey mb-6">
                            This file type ({{ getExtensionByXNode(activeFile) }}) cannot be viewed in the browser.
                        </p>
                        
                        <v-btn 
                            color="primary" 
                            prepend-icon="mdi-download" 
                            rounded="pill"
                            @click="handleDownload"
                        >
                            Download File
                        </v-btn>
                    </div>

                </v-container>

                <div class="pa-4">
                    <v-row dense>
                        <v-col cols="6" sm="3">
                            <div class="text-caption text-grey">File Size</div>
                            <div class="text-body-2">{{ activeFile.size_str }}</div>
                        </v-col>
                        <v-col cols="6" sm="3">
                            <div class="text-caption text-grey">Type</div>
                            <div class="text-body-2">{{ activeFile.ntype }}</div>
                        </v-col>
                        <v-col cols="12" sm="6">
                            <div class="text-caption text-grey">Node ID</div>
                            <div class="text-caption text-grey-darken-3 font-family-monospace">
                                {{ activeFile.node_id }}
                            </div>
                        </v-col>
                    </v-row>
                </div>
            </v-card-text>
        </v-card>
    </v-dialog>
  </div>

    <!-- </v-container> -->
</template>


<style lang="scss" scoped>
.breadcrumb-item:hover {
    text-decoration: underline;
    color: #1976D2 !important; /* Vuetify Primary Blue */
}

.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #E0E0E0; /* Light gray to match theme */
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: #BDBDBD;
}

/* Hover effect for files */
.file-card {
  transition: background-color 0.2s ease;
}

.file-card:hover {
  background-color: rgba(0, 0, 0, 0.06) !important;
}
</style>


<script setup lang="ts">
import DropZone from '@/components/DropZone.vue';
import {ref,computed, onMounted} from 'vue';
import { useMictlanXStore, type XNodeDTO } from '@/stores/mictlanx';
import { useRoute, useRouter } from 'vue-router';

// --- SETUP ---
const route  = useRoute();
const router = useRouter();

const mictlanxStore = useMictlanXStore();
const current_xnodes = ref<XNodeDTO[]>([])
const isDragging = ref(false);

// const breadcrumbs = ref<string[]>(['X']); // Initial Path
const selectedNodeId = ref<string | null>(null);
const selectedIds = ref<Set<string>>(new Set());
// Modal State
const showPreviewModal = ref(false);
const activeFile = ref<XNodeDTO | null>(null);
const lastFocusedId = ref<string | null>(null);

// --- CONTEXT MENU STATE (New) ---
const showContextMenu = ref(false);
const contextMenuX = ref(0);
const contextMenuY = ref(0);
// We track which item was specifically right-clicked for single-item actions like "Rename"
const contextMenuItem = ref<XNodeDTO | null>(null);


definePage({
    name: 'Dashboard',
    meta: {
        requiresAuth: true,
        layout: 'dashboard',
    },
});
const isSingleSelection = computed(() => selectedIds.value.size === 1);
// Check if file is an image
const isImage = computed(() => {
    if (!activeFile.value) return false;
    const ext = getExtensionByXNode(activeFile.value);
    return ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext);
});

const currentFolderId = computed(() => {
    // If no param, we are at ROOT
    console.log('Route Params:', route.params);
    return ((route.params as any).nodeId as string) || 'root';
});

const previewFileId = computed(() => {
    return (route.query.preview as string) || null;
});

// --- 3. COMPUTED: Get files for current path ---
const currentFiles = computed(() => {
    return current_xnodes.value;
});



const selectedCount = computed(() => selectedIds.value.size);


watch(
    () => (route.params as any).nodeId, 
    async (s) => {
        // Reset selection when changing folders
        selectedIds.value.clear();
        showPreviewModal.value = false;
        await fetchFolderContent();
    },
    {immediate: true}
);

// Watch for Query Param changes (Modal toggling via browser Back/Forward buttons)
watch(
    () => route.query.preview,
    async (newId) => {
        if (!newId) {
            showPreviewModal.value = false;
            activeFile.value = null;
        } else {
            // If modal isn't open, open it (Deep linking support)
            const file = current_xnodes.value.find(n => n.node_id === newId);
            if (file) {
                activeFile.value = file;
                showPreviewModal.value = true;
            }
        }
    }
);
onMounted(async () => {
     await fetchFolderContent();
    // await mictlanxStore.getXNodes();
    console.log('Mock File System:', current_xnodes.value);
});


async function fetchFolderContent() {
    // isLoading.value = true;
    // permissionError.value = null;
    current_xnodes.value = []; // Clear previous view

    try {
        // Pass the folder ID to your store (Store needs to handle 'root' or specific ID)
        const nodes = await mictlanxStore.getXNodes(currentFolderId.value);
        current_xnodes.value = nodes;

        // If we have a preview ID in URL, try to find and open it
        if (previewFileId.value) {
            const fileToPreview = nodes.find(n => n.node_id === previewFileId.value);
            if (fileToPreview) {
                activeFile.value = fileToPreview;
                showPreviewModal.value = true;
            } else {
                // File in URL exists but isn't in this folder? 
                // Maybe fetch it individually or just ignore
            }
        }
    } catch (error: any) {
        console.error("Permission/Network Error:", error);
        // Handle 403 / 401 specifically
        if (error.status === 403 || error.message.includes("Unauthorized")) {
            // permissionError.value = "You do not have permission to view this folder.";
        } else {
            // permissionError.value = "Unable to load the underworld.";
        }
    } finally {
        // isLoading.value = false;
    }
}

function handleMenuDownload() {
    if (contextMenuItem.value) {
        console.log('Downloading file from context menu:', contextMenuItem.value.name);
        // Implement download logic here
    }
    showContextMenu.value = false; // Close menu after action
}
function handleMenuRename() {
    if (contextMenuItem.value) {
        console.log('Renaming file from context menu:', contextMenuItem.value.name);
        // Implement rename logic here
    }
    showContextMenu.value = false; // Close menu after action
}
function handleMenuDelete() {
    if (contextMenuItem.value) {
        console.log('Deleting file from context menu:', contextMenuItem.value.name);
        // Implement delete logic here
    }
    showContextMenu.value = false; // Close menu after action   
}

// --- RIGHT CLICK HANDLER (New) ---
function onContextMenu(event: MouseEvent, file: XNodeDTO) {
    // 1. Prevent default browser menu
    event.preventDefault(); 

    // 2. Smart Selection Logic
    // If user right-clicks an item that is NOT currently selected, 
    // we assume they want to select ONLY that item and act on it.
    if (!selectedIds.value.has(file.node_id)) {
        selectedIds.value.clear();
        selectedIds.value.add(file.node_id);
        lastFocusedId.value = file.node_id;
    }
    // (If they right-click an ALREADY selected item, we keep the multi-selection 
    // so they can perform bulk actions)

    // 3. Set Menu Position and Data
    contextMenuItem.value = file;
    showContextMenu.value = false; // Close if open to reset position
    contextMenuX.value = event.clientX;
    contextMenuY.value = event.clientY;

    // 4. Open Menu (nextTick ensures clean re-render if it was already open)
    nextTick(() => {
        showContextMenu.value = true;
    });
}


function handleDownload() {
    console.log('Downloading file:', activeFile?.value?.name);
}

function handleSelection(file: XNodeDTO,event: MouseEvent) {
    const id = file.node_id;
    if(event.shiftKey && lastFocusedId.value){
        // Range selection
        const currentFilesList = currentFiles.value;
        const lastIdx = currentFilesList.findIndex(f => f.node_id === lastFocusedId.value);
        const currentIdx = currentFilesList.findIndex(f => f.node_id === id);
        if(lastIdx !== -1 || currentIdx !== -1) {
            const start = Math.min(lastIdx, currentIdx);
            const end = Math.max(lastIdx, currentIdx);
            if(!event.ctrlKey && !event.metaKey) {
                selectedIds.value.clear();
            }
            for(let i = start; i <= end; i++) {
                const xnode = currentFilesList[i];
                if(xnode){
                    selectedIds.value.add(xnode.node_id);
                }
            }
        }

    }
    else if (event.ctrlKey || event.metaKey) {
        // Toggle selection
        if (selectedIds.value.has(id)) {
            selectedIds.value.delete(id);
        } else {
            selectedIds.value.add(id);
            lastFocusedId.value = id;
        }
        // lastFocusedId.value = id;
    } else {
        // Single selection
        selectedIds.value.clear();
        selectedIds.value.add(id);
        lastFocusedId.value = id;
    }

}
function clearSelection() {
    selectedIds.value.clear();
    lastFocusedId.value = null;
}
function handleBulkDelete() {
    console.log("Deleting items:", Array.from(selectedIds.value));
    // Implement delete logic here
}
function handleBulkDownload() {
    console.log("Downloading items:", Array.from(selectedIds.value));
}


// 2. DOUBLE CLICK: Action (Enter Folder OR Open Preview)
function handleDoubleClick(xnode: XNodeDTO) {
    if (xnode.ntype === 'FOLDER') {
        // Action: Enter Folder
        mictlanxStore.breadcrumbs.push({ name: xnode.name, node_id: xnode.node_id });
        // breadcrumbs.value.push(file.name);
        selectedNodeId.value = null; // Clear selection on nav
        router.push({ name: 'Dashboard', params: { nodeId: xnode.node_id } });
    } else {
        // Action: Open Modal
        activeFile.value = xnode;
        showPreviewModal.value = true;
    }
}


// --- 4. ACTIONS ---

// Helper to check if it's the last crumb (for styling)
function isLast(index: number) {
    return index === Array.from(mictlanxStore.breadcrumbs.values()).length - 1;
}

// Navigate UP when clicking breadcrumbs
function navigateTo(index: number) {
    const xs = Array.from(mictlanxStore.breadcrumbs.values())
    const targetCrumb = xs[index];

    console.log('Navigating to:', targetCrumb);

    clearSelection();
    const newBreadcrumbs = xs.slice(0, index + 1);
    mictlanxStore.breadcrumbs = newBreadcrumbs.splice(0, mictlanxStore.breadcrumbs.length, ...newBreadcrumbs);

    if (targetCrumb?.node_id == "root") {
        console.log('Navigating to root');
        router.push({ name: 'Dashboard', params: {nodeId:""} });
    } else if (targetCrumb) {
        router.push({ name: 'Dashboard', params: { nodeId: targetCrumb.node_id } });
    }
}

// 3. Helper to get icon and color based on file type
function getExtensionByXNode(xnode: XNodeDTO): string {
    if (xnode.ntype === 'FOLDER') {
        return 'folder';
    }
    // remove dot from extension and convert to lowercase
    const ext = xnode.extension.startsWith('.') ? xnode.extension.slice(1) : xnode.extension;
    return ext.toLowerCase();
}
function getFileIconByExtension(type: string) {
  switch (type) {
    case 'folder': return { icon: 'mdi-folder', color: 'light-blue-darken-1' }
    case 'pdf': return { icon: 'mdi-file-pdf-box', color: 'red-darken-1' }
    case 'doc': return { icon: 'mdi-file-word-box', color: 'blue-darken-3' }
    case 'xls': return { icon: 'mdi-file-excel-box', color: 'green-darken-3' }
    case 'jpg' : 
    case 'png' : 
        return { icon: 'mdi-file-image', color: 'yellow-darken-3' } // Light green for PNG
    default: return { icon: 'mdi-file', color: 'grey' }
  }
}


function onDragOver(event: DragEvent) {
    // Optional: Add visual feedback for drag over
    console.log('Drag over', event);
    isDragging.value = true;
}
function onDragLeave(event: DragEvent) {
    // Optional: Remove visual feedback for drag leave
    console.log('Drag leave', event);
    const relatedTarget = event.relatedTarget as HTMLElement | null;

    if(relatedTarget?.closest('.position-relative')) {
        return;
    }

    // if(event.relatedTarget as HTMLElement)
    isDragging.value = false;
}
function onDrop(event: DragEvent) {
    isDragging.value = false;
    const files = event.dataTransfer?.files;
    console.log('Dropped files:', files);
}






</script>