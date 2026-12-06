import Swal from 'sweetalert2'

export const innerSwal = Swal.mixin({
  background: '#111A2E',
  color: '#F5F0E8',
  confirmButtonColor: '#6E1D33',
  cancelButtonColor: '#1E293B',
  iconColor: '#C8A96A',
  buttonsStyling: true,
  customClass: {
    popup: 'rounded-3xl border border-[#C8A96A]/30 shadow-2xl',
    title: 'font-display text-2xl tracking-wide text-[#F5F0E8]',
    htmlContainer: 'text-sm text-[#B8B0A4]',
    confirmButton: 'rounded-xl px-5 py-2.5 text-sm font-medium',
    cancelButton: 'rounded-xl px-5 py-2.5 text-sm font-medium text-[#F5F0E8]',
  },
})

export function innerToast(title, icon = 'success') {
  return Swal.fire({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2600,
    timerProgressBar: true,
    icon,
    title,
    background: '#111A2E',
    color: '#F5F0E8',
    iconColor: '#C8A96A',
    customClass: {
      popup: 'rounded-2xl border border-[#C8A96A]/30 shadow-xl',
    },
  })
}
