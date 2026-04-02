let patients = [];

function init() {
    loadData();
    renderTable();
    document.getElementById('patientForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('cancelBtn').addEventListener('click', resetForm);
}

function loadData() {
    patients = JSON.parse(localStorage.getItem('patients')) || [];
}

function saveData() {
    localStorage.setItem('patients', JSON.stringify(patients));
}

function generateUUID() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('patientId').value;
    const patientData = {
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        admissionDate: document.getElementById('admissionDate').value,
        condition: document.getElementById('condition').value
    };

    if (id) {
        updatePatient(id, patientData);
    } else {
        addPatient(patientData);
    }

    saveData();
    renderTable();
    resetForm();
}

function addPatient(data) {
    patients.push({ id: generateUUID(), ...data });
}

function updatePatient(id, data) {
    const index = patients.findIndex(p => p.id === id);
    if (index !== -1) patients[index] = { id, ...data };
}

function deletePatient(id) {
    if (confirm('Hapus data pasien ini?')) {
        patients = patients.filter(p => p.id !== id);
        saveData();
        renderTable();
    }
}

function editPatient(id) {
    const patient = patients.find(p => p.id === id);
    if (!patient) return;

    document.getElementById('patientId').value = patient.id;
    document.getElementById('name').value = patient.name;
    document.getElementById('age').value = patient.age;
    document.getElementById('admissionDate').value = patient.admissionDate;
    document.getElementById('condition').value = patient.condition;

    document.getElementById('formTitle').textContent = 'Edit Pasien';
    document.getElementById('cancelBtn').classList.remove('d-none');
    document.getElementById('saveBtn').textContent = 'Perbarui';
}

function resetForm() {
    document.getElementById('patientForm').reset();
    document.getElementById('patientId').value = '';
    document.getElementById('formTitle').textContent = 'Tambah Pasien';
    document.getElementById('saveBtn').textContent = 'Simpan';
    document.getElementById('cancelBtn').classList.add('d-none');
}

function renderTable() {
    const tbody = document.getElementById('patientList');
    tbody.innerHTML = '';

    if (patients.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-4">Belum ada data pasien</td></tr>`;
        return;
    }

    patients.forEach(patient => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="ps-4 fw-medium">${patient.name}</td>
            <td>${patient.age} Thn</td>
            <td>${patient.admissionDate}</td>
            <td class="text-truncate" style="max-width: 250px;">${patient.condition}</td>
            <td class="text-end pe-4">
                <button onclick="editPatient('${patient.id}')" class="btn btn-sm btn-light text-primary me-1"><i class="bi bi-pencil"></i></button>
                <button onclick="deletePatient('${patient.id}')" class="btn btn-sm btn-light text-danger"><i class="bi bi-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

document.addEventListener('DOMContentLoaded', init);
