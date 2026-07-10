import Swal from "sweetalert2";

const baseConfig = {
  buttonsStyling: true,
  showCloseButton: true,
  customClass: { popup: "rounded-2xl" },
};

export const alerts = {
  success: (title, text = "") =>
    Swal.fire({
      ...baseConfig,
      icon: "success",
      title,
      text,
      iconColor: "#16a34a",
      confirmButtonText: "Entendido",
      timer: 2500,
      timerProgressBar: true,
    }),

  error: (title, text = "") =>
    Swal.fire({
      ...baseConfig,
      icon: "error",
      title,
      text,
      iconColor: "#dc2626",
      confirmButtonText: "Cerrar",
    }),

  warning: (title, text = "") =>
    Swal.fire({
      ...baseConfig,
      icon: "warning",
      title,
      text,
      iconColor: "#f59e0b",
      confirmButtonText: "Entendido",
    }),

  confirm: async (title, text = "", confirmText = "Sí, confirmar") => {
    const result = await Swal.fire({
      ...baseConfig,
      icon: "question",
      title,
      text,
      iconColor: "#1e3a8a",
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });
    return result.isConfirmed;
  },

  toast: (title, icon = "success") => {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 2500,
      timerProgressBar: true,
      iconColor: icon === "success" ? "#16a34a" : icon === "error" ? "#dc2626" : "#1e3a8a",
    });
    return Toast.fire({ icon, title });
  },

  loading: (title = "Procesando...") => {
    Swal.fire({
      title,
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => Swal.showLoading(),
    });
  },

  close: () => Swal.close(),
};
