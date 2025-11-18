export default function DocumentCard({ document }) {
  return (
    <div className="p-4 bg-white shadow-md rounded-lg border">
      <h3 className="text-lg font-semibold">{document.name}</h3>
      <p className="text-gray-600">Tipo: {document.type}</p>
      <button className="mt-2 px-3 py-1 bg-blue-600 text-white rounded-md">
        Ver documento
      </button>
    </div>
  );
}
