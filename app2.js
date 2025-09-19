// Paste your Supabase URL and key here
const supabaseUrl = 'https://lirhoqnnhwciruraqwjt.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxpcmhvcW5uaHdjaXJ1cmFxd2p0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMzg0NjAsImV4cCI6MjA3MzcxNDQ2MH0.Wi8-RpsbBll2cJsKYvPPge2x1FdD62vcCKgQLgP9ORE';

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

document.addEventListener('DOMContentLoaded', () => {

    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const logoutBtn = document.getElementById('logoutBtn');



    const dragArea = document.getElementById('drag-area');
    const fileInput = document.getElementById('fileInput');
    const uploadedImageContainer = document.getElementById('uploadedImageContainer');


    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'flex items-center justify-between p-4 bg-gray-700 rounded-lg shadow-md';
            li.innerHTML = `
                <span class="flex-1 ${task.completed ? 'line-through text-gray-400' : 'text-white'}">${task.text}</span>
                <div class="flex space-x-2">
                    <button class="editBtn text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-full" data-index="${index}">Edit</button>
                    <button class="deleteBtn text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full" data-index="${index}">Delete</button>
                </div>
            `;
            taskList.appendChild(li);
        });
    }

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            tasks.push({ text: taskText, completed: false });
            saveTasks();
            renderTasks();
            taskInput.value = '';
        }
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }

    function editTask(index) {
        const newTaskText = prompt('Edit your task:', tasks[index].text);
        if (newTaskText !== null && newTaskText.trim() !== '') {
            tasks[index].text = newTaskText.trim();
            saveTasks();
            renderTasks();
        }
    }

    addTaskBtn.addEventListener('click', addTask);

    taskList.addEventListener('click', (e) => {
        if (e.target.classList.contains('deleteBtn')) {
            const index = e.target.getAttribute('data-index');
            deleteTask(index);
        }
        if (e.target.classList.contains('editBtn')) {
            const index = e.target.getAttribute('data-index');
            editTask(index);
        }
    });

    logoutBtn.addEventListener('click', () => {
        window.location.href = 'index.html'; 
    });

    renderTasks();

    // --- Image Upload Functions and Event Listeners (New) ---
    async function uploadImage(file) {
        if (!file) return;

        const fileName = `${Date.now()}_${file.name}`;
        
        // Upload the image to the 'images' bucket
        const { data, error } = await supabase.storage
            .from('images')
            .upload(fileName, file, {
                cacheControl: '3600',
                upsert: false
            });

        if (error) {
            console.error('Error uploading image:', error.message);
            alert('Image upload failed: ' + error.message);
            return;
        }

        const { data: { publicUrl } } = supabase.storage
            .from('images')
            .getPublicUrl(data.path);

        // Display the uploaded image
        const imgElement = document.createElement('img');
        imgElement.src = publicUrl;
        imgElement.alt = "Uploaded Image";
        imgElement.classList.add('w-full', 'max-w-xs', 'h-auto', 'object-contain', 'rounded-lg', 'mt-4');
        uploadedImageContainer.innerHTML = '';
        uploadedImageContainer.appendChild(imgElement);

        alert('Image uploaded successfully!');
    }

    if (dragArea) {

        dragArea.addEventListener('click', () => fileInput.click());

        // Handle file drop events
        dragArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            dragArea.classList.add('bg-gray-600');
        });

        dragArea.addEventListener('dragleave', () => {
            dragArea.classList.remove('bg-gray-600');
        });

        dragArea.addEventListener('drop', (e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file) {
                uploadImage(file);
            }
            dragArea.classList.remove('bg-gray-600');
        });
    }

    if (fileInput) {
        // Handle file selection via input
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                uploadImage(file);
            }
        });
    }
});