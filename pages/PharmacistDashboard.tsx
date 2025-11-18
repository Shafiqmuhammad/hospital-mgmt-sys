import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { InventoryItem, Prescription } from '../types';
import Modal from '../components/Modal';
import Input from '../components/Input';
import PlusIcon from '../components/icons/PlusIcon';

interface PharmacistDashboardProps {
    inventory: InventoryItem[];
    prescriptions: Prescription[];
    onSaveInventoryItem: (item: InventoryItem) => void;
    onDispensePrescription: (prescriptionId: string) => void;
}

const PharmacistDashboard: React.FC<PharmacistDashboardProps> = ({ inventory, prescriptions, onSaveInventoryItem, onDispensePrescription }) => {
    const [activeTab, setActiveTab] = useState('dispensing');
    const [isItemModalOpen, setItemModalOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState<InventoryItem | null>(null);

    const handleOpenItemModal = (item: InventoryItem | null) => {
        setCurrentItem(item);
        setItemModalOpen(true);
    };
    
    const renderContent = () => {
        switch(activeTab) {
            case 'inventory':
                return (
                    <Card>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold">Inventory Management</h2>
                            <Button size="small" onClick={() => handleOpenItemModal(null)}><PlusIcon className="mr-2"/>Add Item</Button>
                        </div>
                        <table className="w-full text-left">
                            <thead><tr className="border-b"><th className="p-2">Name</th><th className="p-2">Qty</th><th className="p-2">Reorder At</th><th className="p-2">Expiry</th><th className="p-2">Actions</th></tr></thead>
                            <tbody>
                                {inventory.map(item => (
                                    <tr key={item.id} className={`border-b ${item.quantity <= item.reorderPoint ? 'bg-yellow-50' : ''}`}>
                                        <td className="p-2 font-medium">{item.name}</td>
                                        <td className="p-2">{item.quantity}</td>
                                        <td className="p-2">{item.reorderPoint}</td>
                                        <td className="p-2">{item.expiryDate}</td>
                                        <td className="p-2"><Button size="small" variant="secondary" onClick={() => handleOpenItemModal(item)}>Edit</Button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Card>
                );
            case 'dispensing':
            default:
                return (
                    <Card>
                        <h2 className="text-xl font-semibold">Pending Prescriptions</h2>
                        <table className="w-full text-left mt-4">
                            <thead><tr className="border-b"><th className="p-2">Date</th><th className="p-2">Patient ID</th><th className="p-2">Medication</th><th className="p-2">Dosage</th><th className="p-2">Actions</th></tr></thead>
                            <tbody>
                                {prescriptions.map(p => (
                                    <tr key={p.id} className="border-b">
                                        <td className="p-2">{p.date}</td>
                                        <td className="p-2">{p.patientId}</td>
                                        <td className="p-2">{p.medication}</td>
                                        <td className="p-2">{p.dosage}</td>
                                        <td className="p-2"><Button size="small" onClick={() => onDispensePrescription(p.id)}>Dispense</Button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Card>
                );
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Pharmacist Dashboard</h1>
             <div className="border-b mb-6">
                <nav className="flex space-x-2">
                    {['dispensing', 'inventory'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 font-medium text-sm rounded-t-lg ${activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-primary'}`}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </nav>
            </div>
            {renderContent()}
            <InventoryItemModal isOpen={isItemModalOpen} item={currentItem} onSave={onSaveInventoryItem} onClose={() => setItemModalOpen(false)} />
        </div>
    );
};

const InventoryItemModal: React.FC<{ isOpen: boolean; item: InventoryItem | null; onSave: (item: InventoryItem) => void; onClose: () => void; }> = ({ isOpen, item, onSave, onClose }) => {
    const [formData, setFormData] = useState<Omit<InventoryItem, 'id'>>({ name: '', quantity: 0, reorderPoint: 10, expiryDate: '' });

    React.useEffect(() => {
        setFormData(item ? { ...item } : { name: '', quantity: 0, reorderPoint: 10, expiryDate: '' });
    }, [item, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'quantity' || name === 'reorderPoint' ? parseInt(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ ...formData, id: item?.id || '' });
        onClose();
    };

    return (
        <Modal title={item ? "Edit Item" : "Add New Item"} isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Name" name="name" value={formData.name} onChange={handleChange} required />
                <Input label="Quantity" name="quantity" type="number" value={formData.quantity} onChange={handleChange} required />
                <Input label="Reorder Point" name="reorderPoint" type="number" value={formData.reorderPoint} onChange={handleChange} required />
                <Input label="Expiry Date" name="expiryDate" type="date" value={formData.expiryDate} onChange={handleChange} required />
                <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Save</Button>
                </div>
            </form>
        </Modal>
    );
};


export default PharmacistDashboard;
