export const createValidationSchema = {
  pageTitle: {
    isString: {
      errorMessage: "Title must be a string",
    },
    notEmpty: {
      errorMessage: "Title is required",
    },
  },
  pages: {
    isArray: {
      errorMessage: "Pages must be an array",
    },
  },
  "pages.*.id": {
    isString: true,
    notEmpty: true,
  },
  "pages.*.title": {
    isString: true,
    notEmpty: true,
  },
  "pages.*.widgets": {
    isArray: true,
  },
  "pages.*.widgets.*.id": {
    isString: true,
    notEmpty: true,
  },
  "pages.*.widgets.*.type": {
    isString: true,
    notEmpty: true,
  },
  "pages.*.widgets.*.x": {
    isNumeric: true,
  },
  "pages.*.widgets.*.y": {
    isNumeric: true,
  },
  "pages.*.widgets.*.width": {
    isNumeric: true,
  },
  "pages.*.widgets.*.height": {
    isNumeric: true,
  },
  "pages.*.widgets.*.props": {
    isObject: true,
  },
};