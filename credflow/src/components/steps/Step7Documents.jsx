import { useState, useRef } from "react";

import { useDropzone } from "react-dropzone";

import SignatureCanvas from "react-signature-canvas";

import useLoanStore from "../../store/useLoanStore";

import { FaFileUpload } from "react-icons/fa";

const Step7Documents = () => {

  const {
    nextStep,
    prevStep,
    updateFormData,
  } = useLoanStore();

  const [files, setFiles] =
    useState([]);

  const sigCanvas =
    useRef();

  // FILE UPLOAD

  const onDrop = (acceptedFiles) => {

    const uploadedFiles =
      acceptedFiles.map((file) => ({
        file,
        preview:
          URL.createObjectURL(file),
      }));

    setFiles((prev) => [
      ...prev,
      ...uploadedFiles,
    ]);
  };

  const {
    getRootProps,
    getInputProps,
  } = useDropzone({
    onDrop,
  });

  // SIGNATURE

  const clearSignature = () => {

    sigCanvas.current.clear();
  };

  const saveData = () => {

    if (!sigCanvas.current) {

      alert(
        "Please add signature"
      );

      return;
    }

    const signature =
      sigCanvas.current.toDataURL(
        "image/png"
      );

    updateFormData({
      documents: files,
      signature,
    });

    nextStep();
  };

  return (

    <div className="bg-white p-6 rounded shadow space-y-6">

      {/* Title */}

      <div>

        <h2 className="text-2xl font-bold mb-1">
          Documents & Signature
        </h2>

        <p className="text-sm text-gray-600">
          Upload required documents and complete your e-signature
        </p>

      </div>

      {/* Upload Section */}

      <div>

        <label className="block text-sm font-medium mb-3">
          Upload Documents
        </label>

        <div
          {...getRootProps()}
          className="border-2 border-dashed border-gray-300 rounded p-8 text-center cursor-pointer hover:bg-gray-50"
        >

          <input {...getInputProps()} />

          <FaFileUpload className="mx-auto text-3xl text-gray-500 mb-3" />

          <p className="font-medium">
            Drag & Drop Files Here
          </p>

          <p className="text-sm text-gray-500 mt-1">
            or click to browse files
          </p>

        </div>

      </div>

      {/* Uploaded Files */}

      {files.length > 0 && (

        <div>

          <h3 className="text-lg font-semibold mb-3">
            Uploaded Files
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

            {files.map((item, index) => (

              <div
                key={index}
                className="border rounded p-3 bg-white"
              >

                {item.file.type.startsWith(
                  "image/"
                ) ? (

                  <img
                    src={item.preview}
                    alt="preview"
                    className="h-40 w-full object-cover rounded"
                  />

                ) : (

                  <div className="h-40 flex items-center justify-center bg-gray-100 rounded text-gray-500">
                    PDF File
                  </div>

                )}

                <p className="text-sm mt-2 truncate">
                  {item.file.name}
                </p>

              </div>
            ))}

          </div>

        </div>
      )}

      {/* Signature */}

      <div>

        <label className="block text-sm font-medium mb-3">
          E-Signature
        </label>

        <div className="border rounded overflow-hidden bg-white">

          <SignatureCanvas
            ref={(ref) => {
              sigCanvas.current = ref;
            }}
            penColor="black"
            canvasProps={{
              width:
                window.innerWidth > 768
                  ? 850
                  : 320,

              height: 200,

              className:
                "w-full bg-white",
            }}
          />

        </div>

        <button
          type="button"
          onClick={clearSignature}
          className="mt-3 bg-gray-200 px-5 py-2 rounded hover:bg-gray-300"
        >
          Clear Signature
        </button>

      </div>

      {/* Info */}

      <div className="bg-gray-100 p-3 rounded text-sm text-gray-600">
        Uploaded files are securely stored and used only for verification purposes.
      </div>

      {/* Buttons */}

      <div className="flex justify-between pt-2">

        <button
          type="button"
          onClick={prevStep}
          className="bg-gray-200 px-6 py-2 rounded hover:bg-gray-300"
        >
          Back
        </button>

        <button
          type="button"
          onClick={saveData}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-900"
        >
          Continue
        </button>

      </div>

    </div>
  );
};

export default Step7Documents;