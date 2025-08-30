import React from 'react';

const VehicleDetailsModal = ({ isOpen, onClose, title, vehicles, filterType }) => {
  if (!isOpen) return null;

  const getFilteredVehicles = () => {
    switch (filterType) {
      case 'maintenance':
        return vehicles.filter(v => v.status === 'in_workshop' || v.status === 'ready_for_pickup');
      case 'connected':
        return vehicles;
      case 'needs_maintenance':
        return vehicles.filter(v => v.status === 'needs_maintenance');
      case 'critical':
        return vehicles.filter(v => v.status === 'accident' || v.status === 'under_disposal');
      default:
        return vehicles;
    }
  };

  const filteredVehicles = getFilteredVehicles();

  const getStatusClass = (status) => {
    switch (status) {
      case 'normal':
        return 'bg-green-500 text-white';
      case 'needs_maintenance':
        return 'bg-yellow-500 text-white';
      case 'in_workshop':
        return 'bg-blue-500 text-white';
      case 'ready_for_pickup':
        return 'bg-purple-500 text-white';
      case 'accident':
        return 'bg-red-500 text-white';
      case 'under_disposal':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatCoordinates = (lat, lng) => {
    return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-5xl mx-4 max-h-[80vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {filteredVehicles.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              لا توجد سيارات في هذه الفئة حالياً
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredVehicles.map((vehicle) => (
                <div key={vehicle.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800">{vehicle.id}</h3>
                      <p className="text-gray-600">{vehicle.model}</p>
                      <div className="mt-2">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusClass(vehicle.status)}`}>
                          {vehicle.statusAr}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <span className="text-sm text-gray-600">المسافة المقطوعة:</span>
                        <span className="font-semibold mr-2">{vehicle.mileage.toLocaleString()} كم</span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">مستوى الوقود:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${vehicle.fuelLevel > 50 ? 'bg-green-500' : vehicle.fuelLevel > 25 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${vehicle.fuelLevel}%` }}
                            ></div>
                          </div>
                          <span className="text-sm">{Math.round(vehicle.fuelLevel)}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">حرارة المحرك:</span>
                        <span className={`font-semibold mr-2 ${vehicle.engineTemp > 110 ? 'text-red-600' : vehicle.engineTemp > 100 ? 'text-yellow-600' : 'text-green-600'}`}>
                          {Math.round(vehicle.engineTemp)}°C
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <span className="text-sm text-gray-600">مستوى البطارية:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${vehicle.batteryLevel > 50 ? 'bg-green-500' : vehicle.batteryLevel > 25 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${vehicle.batteryLevel}%` }}
                            ></div>
                          </div>
                          <span className="text-sm">{Math.round(vehicle.batteryLevel)}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">آخر تحديث:</span>
                        <p className="font-mono text-sm text-gray-800">{formatTime(vehicle.lastUpdate)}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <span className="text-sm text-gray-600">موقع GPS:</span>
                        <div className="font-mono text-sm text-blue-600">
                          📍 {formatCoordinates(vehicle.location.lat, vehicle.location.lng)}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">العنوان:</span>
                        <p className="text-sm text-gray-800">{vehicle.location.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="border-t p-4 bg-gray-50">
          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailsModal;