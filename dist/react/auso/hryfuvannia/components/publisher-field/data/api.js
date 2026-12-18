import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import { buildLmsUrl } from '../../../../../utils';
var BASE_REQUEST_HEADERS = {
  headers: {
    Accept: 'application/json'
  }
};
var HTTP_TOO_MANY_REQUESTS = 429;
var ENDPOINTS = {
  getPublishers: function getPublishers(query) {
    return buildLmsUrl("/api/hryfuvannia/v1/publisher-search/?query=".concat(encodeURIComponent(query)));
  }
};
export var getPublishers = function getPublishers(query) {
  var client = getAuthenticatedHttpClient();
  return client.get(ENDPOINTS.getPublishers(query), BASE_REQUEST_HEADERS).then(function (response) {
    return response.data.map(function (item) {
      return {
        value: item,
        label: item
      };
    });
  });
};
export var isRateLimitError = function isRateLimitError(error) {
  var _error$response;
  return (error === null || error === void 0 || (_error$response = error.response) === null || _error$response === void 0 ? void 0 : _error$response.status) === HTTP_TOO_MANY_REQUESTS;
};
//# sourceMappingURL=api.js.map