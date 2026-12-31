/**
 * 조회한 값을 multipart 요청에 담는다.
 * FormData 는 null 과 undefined 를 문자열로 바꾸므로 값이 없는 속성은 보내지 않는다.
 */
export function appendFormValues(formData, values) {
  for (const [key, value] of Object.entries(values)) {
    if (value !== null && value !== undefined) {
      formData.append(key, value);
    }
  }
}
