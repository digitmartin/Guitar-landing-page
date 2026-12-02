import { google } from "googleapis";
import { deliveryFees, product } from "./product";

const headers = ["Order ID", "Date & Time", "Customer Name", "Phone Number", "Email Address", "Exact Location", "Product Name", "Quantity", "Price Per Piece", "Total Price", "Payment Method", "Order Status", "Notes"];

export type Order = { orderId:string; dateTime:string; customerName:string; phoneNumber:string; emailAddress:string; location:string; productName:string; quantity:number; pricePerPiece:number; deliveryFee:number; totalPrice:number; paymentMethod:"Cash On Delivery"; orderStatus:"New Order"; notes:string; };
type Input = { name:unknown; phone:unknown; email:unknown; location:unknown; quantity:unknown; deliveryZone:unknown };
export function createOrder(input: Input): Order {
  const name=typeof input.name==="string"?input.name.trim():"", phone=typeof input.phone==="string"?input.phone.trim():"", email=typeof input.email==="string"?input.email.trim().toLowerCase():"", location=typeof input.location==="string"?input.location.trim():"";
  const quantity=Number(input.quantity), zone=input.deliveryZone;
  if(!name) throw new Error("Full name is required."); if(!phone || !/^[+\d][\d\s-]{6,}$/.test(phone)) throw new Error("Enter a valid phone number."); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address."); if(!location) throw new Error("Exact location is required."); if(!Number.isInteger(quantity)||quantity<1||quantity>20) throw new Error("Quantity must be between 1 and 20."); if(zone!=="inside"&&zone!=="outside") throw new Error("Choose a delivery location.");
  const deliveryFee=deliveryFees[zone]; return { orderId:`MGS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`, dateTime:new Intl.DateTimeFormat("en-NP",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kathmandu"}).format(new Date()), customerName:name, phoneNumber:phone, emailAddress:email, location, productName:product.name, quantity, pricePerPiece:product.offerPrice, deliveryFee, totalPrice:product.offerPrice*quantity+deliveryFee, paymentMethod:"Cash On Delivery", orderStatus:"New Order", notes:"" };
}
export async function saveOrderToSheet(order:Order) {
  const {GOOGLE_SHEET_ID,GOOGLE_SHEET_TAB_NAME,GOOGLE_SERVICE_ACCOUNT_EMAIL,GOOGLE_PRIVATE_KEY}=process.env;
  if(!GOOGLE_SHEET_ID||!GOOGLE_SHEET_TAB_NAME||!GOOGLE_SERVICE_ACCOUNT_EMAIL||!GOOGLE_PRIVATE_KEY) throw new Error("Google Sheets is not configured. Add the Google environment variables.");
  const auth=new google.auth.JWT({email:GOOGLE_SERVICE_ACCOUNT_EMAIL,key:GOOGLE_PRIVATE_KEY.replace(/\\n/g,"\n"),scopes:["https://www.googleapis.com/auth/spreadsheets"]});
  const sheets=google.sheets({version:"v4",auth});
  const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId: GOOGLE_SHEET_ID, includeGridData: false });
  let sheet = spreadsheet.data.sheets?.find(item => item.properties?.title?.toLocaleLowerCase() === GOOGLE_SHEET_TAB_NAME.toLocaleLowerCase());
  if (!sheet) {
    const created = await sheets.spreadsheets.batchUpdate({ spreadsheetId: GOOGLE_SHEET_ID, requestBody: { requests: [{ addSheet: { properties: { title: GOOGLE_SHEET_TAB_NAME } } }] } });
    sheet = created.data.replies?.[0]?.addSheet;
  }
  const sheetId = sheet?.properties?.sheetId;
  if (sheetId === undefined) throw new Error("Could not prepare the Orders sheet.");
  const tabName = sheet?.properties?.title || GOOGLE_SHEET_TAB_NAME;
  const range = `'${tabName.replace(/'/g,"''")}'`;
  const existing = await sheets.spreadsheets.values.get({ spreadsheetId: GOOGLE_SHEET_ID, range: `${range}!A1:M1` });
  if (!existing.data.values?.[0]?.length) await sheets.spreadsheets.values.update({ spreadsheetId: GOOGLE_SHEET_ID, range: `${range}!A1:M1`, valueInputOption: "RAW", requestBody: { values: [headers] } });
  await sheets.spreadsheets.batchUpdate({ spreadsheetId: GOOGLE_SHEET_ID, requestBody: { requests: [
    { updateSheetProperties: { properties: { sheetId, gridProperties: { frozenRowCount: 1 } }, fields: "gridProperties.frozenRowCount" } },
    { repeatCell: { range: { sheetId, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 13 }, cell: { userEnteredFormat: { backgroundColor: { red: 0.49, green: 0.25, blue: 0.13 }, textFormat: { foregroundColor: { red: 1, green: 1, blue: 1 }, bold: true, fontSize: 10 }, horizontalAlignment: "CENTER", verticalAlignment: "MIDDLE", wrapStrategy: "WRAP" } }, fields: "userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment,wrapStrategy)" } },
    { repeatCell: { range: { sheetId, startRowIndex: 1, startColumnIndex: 0, endColumnIndex: 13 }, cell: { userEnteredFormat: { verticalAlignment: "MIDDLE", wrapStrategy: "WRAP" } }, fields: "userEnteredFormat(verticalAlignment,wrapStrategy)" } },
    { repeatCell: { range: { sheetId, startRowIndex: 1, startColumnIndex: 8, endColumnIndex: 10 }, cell: { userEnteredFormat: { numberFormat: { type: "CURRENCY", pattern: "[$Rs.] #,##0" } } }, fields: "userEnteredFormat.numberFormat" } },
    { setBasicFilter: { filter: { range: { sheetId, startRowIndex: 0, startColumnIndex: 0, endColumnIndex: 13 } } } },
    ...[140, 145, 150, 120, 210, 230, 150, 80, 110, 110, 130, 125, 180].map((pixelSize, index) => ({ updateDimensionProperties: { range: { sheetId, dimension: "COLUMNS" as const, startIndex: index, endIndex: index + 1 }, properties: { pixelSize }, fields: "pixelSize" } }))
  ] } });
  await sheets.spreadsheets.values.append({spreadsheetId:GOOGLE_SHEET_ID,range:`${range}!A:M`,valueInputOption:"USER_ENTERED",insertDataOption:"INSERT_ROWS",requestBody:{values:[[order.orderId,order.dateTime,order.customerName,order.phoneNumber,order.emailAddress,order.location,order.productName,order.quantity,order.pricePerPiece,order.totalPrice,order.paymentMethod,order.orderStatus,order.notes]]}});
}
