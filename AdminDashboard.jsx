
import { useEffect, useState } from 'react';

function AdminDashboard() {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        category: 'Rights',
        description: '',
        contact: '',
        link: ''
    });

    const token = localStorage.getItem('token');

    const fetchResources = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                'http://localhost:5000/api/resources'
            );

            if (!response.ok) {
                throw new Error('Unable to load resources');
            }

            const data = await response.json();
            setResources(data);
            setError('');

        } catch (error) {
            setError('Unable to load resources. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setEditingId(null);

        setFormData({
            title: '',
            category: 'Rights',
            description: '',
            contact: '',
            link: ''
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const url = editingId
            ? `http://localhost:5000/api/resources/${editingId}`
            : 'http://localhost:5000/api/resources';

        const method = editingId ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                alert(editingId
                    ? 'Resource updated successfully!'
                    : 'Resource added successfully!');

                resetForm();
                fetchResources();
            } else {
                alert(data.message || 'Operation failed');
            }

        } catch (error) {
            alert('Server connection failed');
        }
    };

    const editResource = (resource) => {
        setEditingId(resource._id);

        setFormData({
            title: resource.title || '',
            category: resource.category || 'Rights',
            description: resource.description || '',
            contact: resource.contact || '',
            link: resource.link || ''
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const deleteResource = async (id) => {
        if (!window.confirm('Are you sure you want to delete this resource?')) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/resources/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert('Resource deleted successfully!');
                fetchResources();
            } else {
                alert(data.message || 'Unable to delete resource');
            }

        } catch (error) {
            alert('Server connection failed');
        }
    };

    return (
        <div className="admin-dashboard">

            <h1>Admin Dashboard</h1>

            <h3>Total Resources: {resources.length}</h3>

            <div className="resource-card admin-form-card">
                <h2>{editingId ? 'Edit Resource' : 'Add New Resource'}</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="title"
                        placeholder="Resource Title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="Rights">Women's Rights</option>
                        <option value="Schemes">Government Schemes</option>
                        <option value="Helplines">Helplines</option>
                        <option value="Organizations">Organizations</option>
                    </select>

                    <textarea
                        name="description"
                        placeholder="Resource Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="contact"
                        placeholder="Contact Details (Optional)"
                        value={formData.contact}
                        onChange={handleChange}
                    />

                    <input
                        type="url"
                        name="link"
                        placeholder="Website Link (Optional)"
                        value={formData.link}
                        onChange={handleChange}
                    />

                    <button type="submit">
                        {editingId ? 'Update Resource' : 'Add Resource'}
                    </button>

                    {editingId && (
                        <button type="button" onClick={resetForm}>
                            Cancel Edit
                        </button>
                    )}
                </form>
            </div>

            <h2 className="manage-heading">Manage Resources</h2>

            {loading ? (
                <p>Loading resources...</p>
            ) : error ? (
                <p>{error}</p>
            ) : resources.length === 0 ? (
                <p>No resources available.</p>
            ) : (
                <div className="admin-resource-grid">
                    {resources.map((resource) => (
                        <div key={resource._id} className="resource-card">
                            <h3>{resource.title}</h3>

                            <p><strong>Category:</strong> {resource.category}</p>
                            <p>{resource.description}</p>

                            {resource.contact && (
                                <p>Contact: {resource.contact}</p>
                            )}

                            {resource.link && (
                                <p>
                                    <a
                                        href={resource.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Visit Website
                                    </a>
                                </p>
                            )}

                            <div className="admin-card-buttons">
                                <button onClick={() => editResource(resource)}>
                                    Edit
                                </button>

                                <button onClick={() => deleteResource(resource._id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default AdminDashboard;
